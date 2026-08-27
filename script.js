let currentPlan = 'Free';

const sampleVideoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modal').classList.add('show');
}

function closeModal() {
  const video = document.querySelector('.video-player');
  if (video) video.pause();
  document.getElementById('modal').classList.remove('show');
}

function showLogin() {
  openModal(`
    <h2>Student Demo Login</h2>
    <p>This is only a frontend simulation. In a real application, these credentials would be securely sent to the backend API.</p>
    <input class="demo-input" placeholder="Email" value="student@example.com" />
    <input class="demo-input" placeholder="Password" type="password" value="123456" />
    <button class="btn primary wide" onclick="demoLogin()">Login</button>
  `);
}

function demoLogin() {
  openModal(`
    <h2>✅ Login Successful</h2>
    <p>The backend would normally verify the user and read subscription information from the cloud database.</p>
    <div class="status">Authenticated user<br>Current plan: <strong>${currentPlan}</strong></div>
  `);
}

function selectPlan(plan) {
  currentPlan = plan;
  openModal(`
    <h2>🎉 ${plan} Plan Selected</h2>
    <p>This simulates updating the user's subscription record in the cloud database.</p>
    <div class="status">Subscription status: <strong>${plan}</strong></div>
    ${plan === 'Premium' ? '<button class="btn primary wide" style="margin-top:18px" onclick="playVideo(\'AWS for Beginners\', true)">Play a Premium Video</button>' : ''}
  `);
}

function playVideo(title, premium) {
  if (premium && currentPlan !== 'Premium') {
    openModal(`
      <h2>🔒 Premium Subscription Required</h2>
      <p><strong>${title}</strong> is premium content.</p>
      <p>The backend checks the user's subscription before returning a streaming URL.</p>
      <button class="btn primary wide" onclick="selectPlan('Premium')">Upgrade to Premium</button>
    `);
    return;
  }

  openModal(`
    <h2>▶ Streaming: ${title}</h2>
    <video class="video-player" controls autoplay playsinline>
      <source src="${sampleVideoUrl}" type="video/mp4">
      Your browser does not support HTML5 video.
    </video>
    <p>This sample video is used only to demonstrate how the browser receives and plays media content.</p>
    <div class="flow-pill">Frontend → Backend API → Subscription Check → S3 → CloudFront CDN → User</div>
    <div class="status">✓ Access granted<br>✓ Streaming URL returned<br>✓ Video delivered to the browser</div>
  `);
}

document.getElementById('modal').addEventListener('click', (event) => {
  if (event.target.id === 'modal') closeModal();
});
