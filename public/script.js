let isSending = false;

/* SEND MESSAGE */

async function sendMessage() {

  if (isSending) return;

  const input =
    document.getElementById('message');

  const chatBox =
    document.getElementById('chat-box');

  const message =
    input.value.trim();

  if (!message) return;

  isSending = true;

  /* USER MESSAGE */

  chatBox.innerHTML += `
    <div class="user-message">
      ${message}
    </div>
  `;

  input.value = '';

  chatBox.scrollTop =
    chatBox.scrollHeight;

  /* LOADING */

  const loading =
    document.createElement('div');

  loading.className =
    'bot-message';

  loading.id = 'loading';

  loading.innerHTML =
    'Mengetik...';

  chatBox.appendChild(loading);

  try {

    const response =
      await fetch('/chat', {

      method: 'POST',

      headers: {
        'Content-Type':
          'application/json'
      },

      body: JSON.stringify({
        message
      })

    });

    const data =
      await response.json();

    /* HAPUS LOADING */

    document
      .getElementById('loading')
      .remove();

    /* BOT MESSAGE */

    chatBox.innerHTML += `
      <div class="bot-message">
        ${data.reply.replace(/\n/g,'<br>')}
      </div>
    `;

    chatBox.scrollTop =
      chatBox.scrollHeight;

  } catch (error) {

    console.log(error);

    const loading =
      document.getElementById('loading');

    if (loading) {
      loading.remove();
    }

    chatBox.innerHTML += `
      <div class="bot-message">
        ⚠️ Server error...
      </div>
    `;

  }

  isSending = false;

}

/* ENTER KEY */

document
  .getElementById('message')
  .addEventListener('keypress', function(e){

    if(e.key === 'Enter'){
      sendMessage();
    }

});

/* QUICK MENU */

function quickQuestion(text){

  const input =
    document.getElementById('message');

  input.value = text;

  sendMessage();

}