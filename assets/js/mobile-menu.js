document.write(`
<!-- Mobile Menu -->
    <div class="offcanvas-menu">
      <div class="offcanvas-content">
        <div class="container h-100">
          <div class="offcanvas-content_wrapin">
            <div class="canvas_head">
              <a href="index.html" class="logo-site">
                <i class="icon icon-davies-logo"></i>
              </a>
              <div class="btn-mobile-menu close-mb-menu text-caption link">
                <i class="icon icon-close"></i>
                CLOSE
              </div>
            </div>
            <div class="canvas_center">
              <ul class="nav-ul-mb" id="mobile-menu">
                <li>
                  <div class="item">
                    <div class="has-sub-menu">
                      <a
                        href="#dropdown-menu-index"
                        class="mb-menu-link text-display-1 collapsed"
                        data-bs-toggle="collapse"
                        aria-expanded="false"
                        aria-controls="dropdown-menu-index"
                      >
                        <span class="text">Home</span>
                      </a>
                      <div
                        id="dropdown-menu-index"
                        class="collapse"
                        data-bs-parent="#mobile-menu"
                      >
                        <ul class="sub-nav-menu">
                          <li>
                            <a href="index.html" class="sub-nav-link text-white"
                              >Home Gradient</a
                            >
                          </li>
                          <li>
                            <a href="index.html" class="sub-nav-link text-white"
                              >Home Animated</a
                            >
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="item">
                    <a href="about.html" class="mb-menu-link text-display-1">
                      <span class="text">About</span>
                    </a>
                  </div>
                </li>

                <li>
                  <div class="item">
                    <div class="has-sub-menu">
                      <a
                        href="#dropdown-menu-2"
                        class="mb-menu-link text-display-1 collapsed"
                        data-bs-toggle="collapse"
                        aria-expanded="false"
                        aria-controls="dropdown-menu-2"
                      >
                        <span class="text">Services</span>
                      </a>
                      <div
                        id="dropdown-menu-2"
                        class="collapse"
                        data-bs-parent="#mobile-menu"
                      >
                        <ul class="sub-nav-menu">
                          <li>
                            <a
                              href="service.html"
                              class="sub-nav-link text-white"
                              >Services</a
                            >
                          </li>
                          <li>
                            <a
                              href="service-single.html"
                              class="sub-nav-link text-white"
                              >Services Single</a
                            >
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="item">
                    <div class="has-sub-menu">
                      <a
                        href="#dropdown-menu-3"
                        class="mb-menu-link text-display-1 collapsed"
                        data-bs-toggle="collapse"
                        aria-expanded="false"
                        aria-controls="dropdown-menu-3"
                      >
                        <span class="text">Blog</span>
                      </a>
                      <div
                        id="dropdown-menu-3"
                        class="collapse"
                        data-bs-parent="#mobile-menu"
                      >
                        <ul class="sub-nav-menu">
                          <li>
                            <a
                              href="blog-standard.html"
                              class="sub-nav-link text-white"
                              >Blog Standard</a
                            >
                          </li>
                          <li>
                            <a
                              href="blog-two-columns.html"
                              class="sub-nav-link text-white"
                              >Blog Grid 2</a
                            >
                          </li>
                          <li>
                            <a
                              href="blog-three-columns.html"
                              class="sub-nav-link text-white"
                              >Blog Grid 3</a
                            >
                          </li>
                          <li>
                            <a
                              href="blog-single.html"
                              class="sub-nav-link text-white"
                              >Blog Single</a
                            >
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="item">
                    <a href="contact.html" class="mb-menu-link text-display-1">
                      <span class="text">Contact</span>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div class="canvas_foot">
              <div class="left">
                <a
                  href="mailto:Nenfx@gmail.com"
                  class="text-caption text-neutral-200"
                  >Nenfx@gmail.com</a
                >
                <p class="text-caption text-neutral-200">
                  CUP <span class="clock"></span>
                </p>
              </div>
              <div class="right">
                <a href="#" class="tf-link-icon text-caption text-neutral-200">
                  <i class="icon icon-arrow-top-right"></i>
                  TWITTER (X)
                </a>
                <a href="#" class="tf-link-icon text-caption text-neutral-200">
                  <i class="icon icon-arrow-top-right"></i>
                  DRIBBBLE
                </a>
                <a href="#" class="tf-link-icon text-caption text-neutral-200">
                  <i class="icon icon-arrow-top-right"></i>
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- /Mobile Menu -->
`);