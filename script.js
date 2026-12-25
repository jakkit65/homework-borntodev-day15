const addToCartBtn = document.getElementById('add-to-cart-btn');
    const qtyInput = document.getElementById('quantity');
    const cartStatus = document.getElementById('cart-status');

    addToCartBtn.addEventListener('click', () => {
      const qty = Number(qtyInput.value) || 1;
      cartStatus.textContent = `เพิ่ม ProShot X100 Digital Camera จำนวน ${qty} ชิ้น ลงตะกร้าเรียบร้อยแล้ว`;
    });

    // กด Submit Rating แล้วเพิ่มรีวิวใหม่ลงในส่วน Reviews ทันที
    const ratingForm = document.getElementById('rating-form');
    const ratingScore = document.getElementById('rating-score');
    const reviewComment = document.getElementById('review-comment');
    const reviewsList = document.getElementById('reviews-list');

    ratingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const score = Number(ratingScore.value);
      const comment = reviewComment.value.trim();
      if (!comment) return;

      const stars = '★'.repeat(score) + '☆'.repeat(5 - score);

      const card = document.createElement('article');
      card.className = 'review-card';

      const header = document.createElement('div');
      header.className = 'review-header';

      const nameEl = document.createElement('span');
      nameEl.className = 'reviewer-name';
      nameEl.textContent = 'ลูกค้าทั่วไป (รีวิวล่าสุด)';

      const starsEl = document.createElement('span');
      starsEl.className = 'review-stars';
      starsEl.textContent = `${stars} (${score}/5)`;

      const textEl = document.createElement('p');
      textEl.className = 'review-text';
      textEl.textContent = comment;

      header.appendChild(nameEl);
      header.appendChild(starsEl);
      card.appendChild(header);
      card.appendChild(textEl);

      reviewsList.prepend(card);
      reviewComment.value = '';
    });