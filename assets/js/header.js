document.write(`
<!-- Header -->
      <header class="tf-header header2">
        <div class="header-inner">
          <a href="index.html" class="logo-site">
            <img src="assets/images/logo/logo.png" alt="" width="120" />
          </a>
          <div class="box-navigation">
            <ul class="nav-menu-main">
              <li class="menu-item">
                <a href="index.html" class="item-link link1">Home</a>
              </li>
              <li class="menu-item">
                <a href="about.html" class="item-link link1">About</a>
              </li>
              <li class="menu-item">
                <a href="service.html" class="item-link link1">Services</a>
              </li>

              <li class="menu-item">
                <a href="blog-standard.html" class="item-link link1">Blog</a>
              </li>
              <li class="menu-item">
                <a href="contact.html" class="item-link link1">Contact</a>
              </li>
            </ul>
          </div>
          <a href="https://wa.me/916383475829" target="_blank" class="tf-btn d-lg-flex d-none">
            Start a Project
          </a>
          <a href="#" class="tf-btn open-mb-menu mobile-menu d-lg-none d-flex">
            <i class="icon icon-grip-lines-solid"></i>
          </a>
        </div>
      </header>
      <!-- /Header -->
`);
    
    // Tiny script to add active class based on URL
    setTimeout(() => {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('a[href="' + path + '"]').forEach(a => {
            if (a.classList.contains('item-link')) {
                a.classList.add('active');
            }
        });
    }, 100);