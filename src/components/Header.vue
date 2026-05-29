<template>
<div class="topbar">
  <div class="topbar-item"><i class="fa-solid fa-map-pin"></i>
 <strong>Roorkee, Uttarakhand</strong></div>
  <div style="display:flex;align-items:center;gap:1.5rem">
    <div class="topbar-item"><i class="fa-solid fa-phone"></i> <strong>+91-8923640803</strong></div>
    <div class="topbar-divider"></div>
    <div class="topbar-item"><i class="fa-solid fa-award"></i> NRAI Affiliated Academy</div>
  </div>
</div>

  <header class="header navbar navbar-expand-lg">

    <div class="container-fluid px-lg-5">
      <!-- Logo -->
      <a class="logo navbar-brand" href="#">
        <div class="logo-section">
          <img src="../assets/dronacharya-shooting-academy-logo.png" alt="Logo" class="logo-img" />
        </div>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- NAVBAR CONTENT -->
      <div class="collapse navbar-collapse" id="mainNavbar">

        <nav class="mx-auto">
          <ul class="nav-links navbar-nav">

            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/about">About</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/gallery">Gallery</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/shop">Shop</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/coaches">Coaches</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/contact">Contact</router-link>
            </li>

          </ul>
        </nav>

        <!-- RIGHT SIDE -->
        <div class="nav-right d-flex flex-column flex-lg-row align-items-center gap-3">
          <router-link to="/enroll">
            <button class="btn btn-sm btn-primary">
              Free Demo Class
            </button>
          </router-link>

        </div>

      </div>

    </div>

  </header>

</template>

<style scoped>
.header {
  width: 100%;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo-section img,
.logo-img {
  max-width: 200px;
  width: 100%;
  object-fit: contain;
}

/* NAV LINKS */
.nav-links {
  gap: 1.5rem;
}

.nav-links .nav-link {
  color: #111827;
  font-weight: 600;
  position: relative;
  transition: 0.3s ease;
}

.nav-links .nav-link:hover,
.nav-links .router-link-active {
  color: #dc2626 !important;
}

/* underline */
.nav-links .nav-link::after {
  content: "";
  position: absolute;
  width: 0%;
  height: 2px;
  background: #dc2626;
  left: 0;
  bottom: 0;
  transition: 0.3s ease;
}

.nav-links .nav-link:hover::after {
  width: 100%;
}

/* RIGHT SIDE */
.nav-right {
  gap: 1rem;
}

.nav-phone {
  font-weight: 600;
  color: #111827;
}


/* MOBILE */
@media (max-width: 991px) {

  .navbar-collapse {
    padding-top: 1rem;
  }

  .nav-links {
    align-items: center;
    text-align: center;
    gap: 0.5rem;
  }

  .nav-right {
    margin-top: 1rem;
    text-align: center;
  }

}

@media (max-width: 576px) {

  .logo-section img,
  .logo-img {
    max-width: 140px;
  }

  .topbar {
    font-size: 0.8rem;
  }

  .nav-cta {
    width: 100%;
  }

}

</style>