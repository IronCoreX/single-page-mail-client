document.addEventListener('DOMContentLoaded', function() {

  // Use buttons to toggle between views
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);

  document.querySelector('#compose-form').onsubmit = (event) => {
    event.preventDefault();
    
    fetch('/emails', {
      method: 'POST',
      body: JSON.stringify({
          recipients: document.querySelector('#compose-recipients').value,
          subject: document.querySelector('#compose-subject').value,
          body: document.querySelector('#compose-body').value
      })
    })
    .then(response => response.json())
    .then(result => {
      load_mailbox('sent');
    });
  };

  // By default, load the inbox
  load_mailbox('inbox');
});

function compose_email() {
  // Show compose view and hide other views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';
  document.querySelector('#email-detail-view').style.display = 'none';

  const detailView = document.querySelector('#email-detail-view');
  if (detailView) detailView.style.display = 'none';

  // Clear out composition fields
  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';
}

function view_email(id) {
  fetch(`/emails/${id}`)
  .then(response => response.json())
  .then(email => {
      // Hide other views and show this one
      document.querySelector('#emails-view').style.display = 'none';
      document.querySelector('#compose-view').style.display = 'none';
      document.querySelector('#email-detail-view').style.display = 'block';
      
      let detailView = document.querySelector('#email-detail-view');
      if (!detailView) {
          detailView = document.createElement('div');
          detailView.id = 'email-detail-view';
          document.querySelector('.container').append(detailView);
      }
      detailView.style.display = 'block';

      detailView.innerHTML = `
        <hr>
        <div><strong>From:</strong> ${email.sender}</div>
        <div><strong>To:</strong> ${email.recipients}</div>
        <div><strong>Subject:</strong> ${email.subject}</div>
        <div><strong>Timestamp:</strong> ${email.timestamp}</div>
        <hr>
        <div style="white-space: pre-wrap;">${email.body}</div>
        <hr>
      `;

      // Mark email as read (PUT request)
      if (!email.read) {
        fetch(`/emails/${email.id}`, {
          method: 'PUT',
          body: JSON.stringify({ read: true })
        });
      }

      const currentUser = document.querySelector('h2').innerText; // The displayed email in header
      if (email.sender !== currentUser) {
        const btn_arch = document.createElement('button');
        btn_arch.innerHTML = email.archived ? "Unarchive" : "Archive";
        btn_arch.className = email.archived ? "btn btn-sm btn-outline-success mr-2" : "btn btn-sm btn-outline-danger mr-2";
        btn_arch.addEventListener('click', () => {
          fetch(`/emails/${email.id}`, {
            method: 'PUT',
            body: JSON.stringify({ archived: !email.archived })
          })
          .then(() => load_mailbox('inbox'));     // Load inbox after archive/unarchive
        });
        detailView.append(btn_arch);
      }

      const btn_reply = document.createElement('button');
      btn_reply.innerHTML = "Reply";
      btn_reply.className = "btn btn-sm btn-outline-primary";
      btn_reply.addEventListener('click', () => {
        compose_email();
        document.querySelector('#compose-recipients').value = email.sender;
        
        let subject = email.subject;
        if (!subject.startsWith("Re: ")) {
            subject = `Re: ${subject}`;
        }
        document.querySelector('#compose-subject').value = subject;
        
        document.querySelector('#compose-body').value = `On ${email.timestamp} ${email.sender} wrote:\n${email.body}\n\n`;
      });
      detailView.append(btn_reply);
  });
}

function load_mailbox(mailbox) {
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';
  document.querySelector('#email-detail-view').style.display = 'none';
  const detailView = document.querySelector('#email-detail-view');
  if (detailView) detailView.style.display = 'none';

  document.querySelector('#emails-view').innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

  fetch(`/emails/${mailbox}`)
  .then(response => response.json())
  .then(emails => {
      emails.forEach(email => {
          // Render in its own box with border
          const newEmail = document.createElement('div');
          newEmail.style.border = "1px solid black";
          newEmail.style.padding = "10px";
          newEmail.style.margin = "5px 0";
          newEmail.style.cursor = "pointer";
          newEmail.className = "list-group-item d-flex justify-content-between";

          // Background color: white (unread) vs gray (read)
          newEmail.style.backgroundColor = email.read ? '#e5e5e5' : 'white';

          newEmail.innerHTML = `
            <span><strong>${email.sender}</strong>   ${email.subject}</span>
            <span class="text-muted">${email.timestamp}</span>
          `;

          // Click to view email
          newEmail.addEventListener('click', () => view_email(email.id));
          document.querySelector('#emails-view').append(newEmail);
      });
  });
}