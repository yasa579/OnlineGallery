document.addEventListener('DOMContentLoaded', () => {
  const uploadForm = document.getElementById('uploadForm');
  const gallery = document.getElementById('gallery');

  // Fetch and display media
  function loadGallery() {
    fetch('/api/media')
      .then(res => res.json())
      .then(media => {
        gallery.innerHTML = '';
        media.forEach(item => {
          const ext = item.filename.split('.').pop().toLowerCase();
          let el;
          if (["jpg","jpeg","png","gif","bmp","webp"].includes(ext)) {
            el = document.createElement('img');
            el.src = item.url;
            el.alt = item.filename;
            el.width = 200;
          } else if (["mp4","webm","ogg","mov","avi"].includes(ext)) {
            el = document.createElement('video');
            el.src = item.url;
            el.controls = true;
            el.width = 200;
          } else {
            el = document.createElement('a');
            el.href = item.url;
            el.textContent = item.filename;
          }
          gallery.appendChild(el);
        });
      });
  }

  loadGallery();

  // Handle upload
  uploadForm.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(uploadForm);
    fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          alert(data.error);
        } else {
          loadGallery();
        }
      })
      .catch(() => alert('Upload failed'));
  });
});
