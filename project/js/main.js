document.addEventListener('DOMContentLoaded', function() {
    // モバイルメニュー
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // 作品フィルター機能
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // アクティブボタンの更新
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 作品のフィルタリング
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.dataset.photographer === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // スムーズスクロール
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // モバイルメニューを閉じる
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                }
            }
        });
    });

    // フォーム送信処理
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // フォームデータの取得（実際のアプリではサーバーに送信）
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            console.log('フォーム送信データ:', data);
            
            // 成功メッセージ
            alert('送信が完了しました！折り返しご連絡いたします。');
            
            // フォームリセット
            form.reset();
        });
    });

    // 写真家予約ボタン
    const bookButtons = document.querySelectorAll('.book-photographer');
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const photographer = this.dataset.photographer;
            const select = document.getElementById('selected-photographer');
            
            if (select) {
                // 対応する写真家を選択
                for (let i = 0; i < select.options.length; i++) {
                    if (select.options[i].value === photographer) {
                        select.selectedIndex = i;
                        break;
                    }
                }
            }
            
            // 予約セクションにスクロール
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 作品閲覧ボタン
    const viewPortfolioButtons = document.querySelectorAll('.view-portfolio');
    viewPortfolioButtons.forEach(button => {
        button.addEventListener('click', function() {
            const photographer = this.dataset.photographer;
            
            // 対応するフィルターボタンをアクティブ化
            filterBtns.forEach(btn => {
                if (btn.dataset.filter === photographer) {
                    btn.click();
                }
            });
            
            // 作品集セクションにスクロール
            document.getElementById('portfolio').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // ヘッダースクロール効果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            }
        }
    });

    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // アニメーション対象の要素を監視
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });

    // スライダー画像のエラーハンドリング
    document.querySelectorAll('.slide img').forEach(img => {
        img.addEventListener('error', function() {
            console.warn('スライダー画像の読み込みに失敗しました:', this.src);
            // 代替画像を設定
            this.src = 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600&q=80';
        });
    });

    console.log('HEXA Photography ウェブサイトが正常に読み込まれました');
});