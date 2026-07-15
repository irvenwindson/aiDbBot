const form = document.getElementById('chat-form');
const input = document.getElementById('message');
const messages = document.getElementById('messages');

function addMessage(role, content) {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${role}`;
  messageEl.textContent = content;
  messages.appendChild(messageEl);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addMessage('user', text);
  input.value = '';
  addMessage('assistant', 'Thinking...');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();
    const lastMessage = messages.querySelector('.message.assistant:last-child');

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    if (lastMessage) {
      lastMessage.textContent = data.reply || 'No response returned.';
    }
  } catch (error) {
    const lastMessage = messages.querySelector('.message.assistant:last-child');
    if (lastMessage) {
      lastMessage.textContent = `Error: ${error.message}`;
    }
  }
});
