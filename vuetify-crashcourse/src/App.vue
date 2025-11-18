<template>
  <v-container fluid class="pa-0 home-wrapper">
    <!-- Hero Section -->
    <div class="hero-section">
      <video
        class="hero-video"
        autoplay
        loop
        muted
        playsinline
        preload="metadata"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
        <!-- Optional fallback -->
        Your browser does not support the video tag.
      </video>

      <div class="hero-overlay">
        <v-container
          class="fill-height d-flex flex-column justify-center align-center text-center"
        >
          <h1 class="text-h2 text-white font-weight-bold mb-4">
            Travel With Purpose
          </h1>
          <p class="text-h6 text-white mb-6">
            Meaningful, ethical and unforgettable experiences that empower
            communities.
          </p>
          <div>
            <v-btn color="primary" class="mr-3" size="large">
              Explore Experiences
            </v-btn>
            <v-btn color="white" variant="outlined" size="large">
              How It Works
            </v-btn>
          </div>
        </v-container>
      </div>
    </div>

    <!-- Trust Indicators -->
    <v-container class="py-10">
      <v-row justify="center">
        <v-col cols="12" class="text-center mb-6">
          <h2 class="text-h5 font-weight-medium">
            Trusted Impact-Driven Travel
          </h2>
        </v-col>

        <v-col cols="12" md="4" class="text-center">
          <v-icon size="40">mdi-earth</v-icon>
          <p>Sustainable & Ethical Travel</p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <v-icon size="40">mdi-handshake</v-icon>
          <p>Local-Led Partnerships</p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <v-icon size="40">mdi-chart-line</v-icon>
          <p>Transparent Measurable Impact</p>
        </v-col>
      </v-row>
    </v-container>

    <!-- Featured Experiences -->
    <v-container class="py-10">
      <div class="text-center mb-6">
        <h2 class="text-h5 font-weight-medium">Top Impact Experiences</h2>
      </div>
      <v-row>
        <v-col v-for="exp in experiences" :key="exp.title" cols="12" md="4">
          <v-card elevation="3">
            <v-img :src="exp.img" :aspect-ratio="1"
        class="bg-surface elevation-10"
        
        cover
         ></v-img>
            <v-card-title class="font-weight-bold">{{
              exp.title
            }}</v-card-title>
            <v-card-text>{{ exp.description }}</v-card-text>
            <v-card-actions>
              <v-btn color="primary" text>Learn More</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
      <div class="text-center mt-6">
        <v-btn color="primary" size="large">View All Experiences</v-btn>
      </div>
    </v-container>

    <!-- How it Works -->
    <v-container class="py-10 grey lighten-4">
      <div class="text-center mb-8">
        <h2 class="text-h5 font-weight-medium">How It Works</h2>
      </div>
      <v-row class="text-center">
        <v-col cols="12" md="4">
          <v-icon size="40">mdi-map-search</v-icon>
          <h3 class="text-h6 font-weight-medium mt-3">1. Discover</h3>
          <p>Choose experiences aligned with passion & purpose.</p>
        </v-col>
        <v-col cols="12" md="4">
          <v-icon size="40">mdi-account-star</v-icon>
          <h3 class="text-h6 font-weight-medium mt-3">2. Personalize</h3>
          <p>Get tailored recommendations & travel guidance.</p>
        </v-col>
        <v-col cols="12" md="4">
          <v-icon size="40">mdi-heart</v-icon>
          <h3 class="text-h6 font-weight-medium mt-3">3. Travel & Impact</h3>
          <p>Experience meaningful travel with verified partners.</p>
        </v-col>
      </v-row>
    </v-container>

    <!-- Figures of partners -->
     <v-container class="py-10">
    <v-row justify="space-around" class="text-center">
      
      <v-col cols="12" sm="6" md="3" class="pa-4">
        <div class="text-h3 font-weight-bold text-blue-darken-4">4000+</div>
        
        <div class="text-body-1 text-medium-emphasis mt-1">People Impacted</div>
      </v-col>
      
      <v-col cols="12" sm="6" md="3" class="pa-4">
        <div class="text-h3 font-weight-bold text-blue-darken-4">1800+</div>
        
        <div class="text-body-1 text-medium-emphasis mt-1">Purpose-Led Explorers</div>
      </v-col>
      
      <v-col cols="12" sm="6" md="3" class="pa-4">
        <div class="text-h3 font-weight-bold text-blue-darken-4">48+</div>
        
        <div class="text-body-1 text-medium-emphasis mt-1">Partners</div>
      </v-col>
      
      <v-col cols="12" sm="6" md="3" class="pa-4">
        <div class="text-h3 font-weight-bold text-blue-darken-4">20000+</div>
        
        <div class="text-body-1 text-medium-emphasis mt-1">T4P Community Rafikis</div>
      </v-col>

    </v-row>
  </v-container>

  <!-- our impact trips -->
   <v-container class="py-12 px-4" style="background-color: #f5f5f5;"> <h2 class="text-h4 text-center mb-10 font-weight-regular text-grey-darken-3">
      Explore Iconic Kenya
    </h2>

    <v-row class="ma-0">
      
      <v-col
        v-for="(trip, index) in trips"
        :key="index"
        cols="12"
        sm="6"
        md="4"
        class="pa-3"
      >
        <v-card
          class="rounded-lg elevation-4 hover-effect"
          link
          :href="trip.link"
          style="overflow: hidden;"
        >
          <v-img 
            :src="trip.image" 
            :alt="trip.title" 
            height="300" 
            cover 
            class="align-end"
          >
            <div class="d-flex justify-end pa-3" style="height: 100%;">
              <v-chip
                class="text-uppercase font-weight-bold elevation-4 pa-4 rounded-lg"
                color="primary"
                text-color="white"
                label
                size="large"
              >
                {{ trip.price }}
              </v-chip>
            </div>
          </v-img>

          <v-card-title 
            class="text-h6 font-weight-bold text-grey-darken-3" 
            style="line-height: 1.2;"
          >
            {{ trip.title }}
          </v-card-title>
          
          <v-card-subtitle class="text-caption text-uppercase font-weight-medium">
            <v-icon size="small" class="mr-1" color="green-darken-1">mdi-map-marker</v-icon>
            {{ trip.location }}
          </v-card-subtitle>

          <v-card-actions class="pt-0">
            <v-btn
              variant="text"
              color="blue-darken-4"
              class="font-weight-bold text-caption"
            >
              View Details
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn icon size="small" color="red-darken-1">
              <v-icon>mdi-heart-outline</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>


    <!-- Testimonials -->
    <v-container class="py-10">
      <div class="text-center mb-6">
        <h2 class="text-h5 font-weight-medium">What Travelers Say</h2>
      </div>
      <v-carousel height="220">
        <v-carousel-item v-for="(review, i) in reviews" :key="i">
          <div class="text-center px-8">
            <p class="italic">"{{ review.quote }}"</p>
            <strong>{{ review.name }}</strong> — <em>{{ review.country }}</em>
          </div>
        </v-carousel-item>
      </v-carousel>
    </v-container>

    <!-- Lead Magnet -->
    <v-container class="py-10 blue-grey lighten-5 text-center">
      <h2 class="text-h6 mb-3 font-weight-medium">
        Get The Free Impact Travel Guide
      </h2>
      <p class="mb-5">
        Delivered to your inbox to help you plan ethical travel wisely.
      </p>
      <v-row justify="center">
        <v-col cols="12" md="5">
          <v-text-field
            placeholder="Enter your email"
            variant="outlined"
            hide-details
          ></v-text-field>
        </v-col>
        <v-col cols="12" md="2">
          <v-btn color="primary" block>Send Guide</v-btn>
        </v-col>
      </v-row>
    </v-container>

    <!-- Final CTA -->
    <v-container class="py-10 text-center">
      <h2 class="text-h5 font-weight-medium mb-5">
        Ready to Travel With Purpose?
      </h2>
      <v-btn color="primary" size="large" class="mr-4">Book A Free Call</v-btn>
      <v-btn variant="outlined" size="large">Browse Experiences</v-btn>
    </v-container>

    <!-- we are features in -->
     <v-container class="py-12 px-4 bg-grey-lighten-5">
    
    <div class="text-center mb-10">
      <h2 class="text-h4 font-weight-bold text-blue-darken-4">
        WE ARE FEATURED IN
      </h2>
      <v-divider 
        class="mx-auto mt-4" 
        style="width: 80px; border-width: 3px; border-color: orange; opacity: 1;"
      ></v-divider>
    </div>

    <v-row justify="center" align="center" class="ma-0">
      <v-col
        v-for="(logo, index) in logos"
        :key="index"
        cols="6"
        sm="4"
        md="2"
        class="d-flex justify-center align-center pa-2"
      >
        <v-card
          flat
          class="pa-4 rounded-lg d-flex justify-center align-center transition-swing elevation-2"
          width="180"
          height="120"
          link
          :href="logo.link"
          target="_blank"
          rel="noopener noreferrer"
          hover
        >
          <v-img
            :src="logo.src"
            :alt="logo.alt"
            contain
            max-width="150"
            max-height="80"
            class="transition-swing opacity-70 hover:opacity-100"

          ></v-img>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

 


  </v-container>

 <!-- footer -->
  <v-footer class="bg-grey-darken-4 py-8 px-4" absolute>
    <v-container>
      <v-row class="text-white align-center">
        
        <!-- Left Column -->
        <v-col cols="12" md="4" class="d-flex flex-column align-center align-md-start mb-6 mb-md-0">
          <v-img
            src="/images/map.svg"
            alt="World Map with Kenya highlighted"
            width="250"
            height="150"
            contain
            class="mb-4"
          />
          <p class="text-body-2 text-md-start text-center mb-0">
            Explore T4P's positive impact trips and accommodations in Kenya.
          </p>
        </v-col>

        <!-- Middle Column -->
        <v-col cols="12" md="4" class="d-flex flex-column align-center mb-6 mb-md-0">
          <div class="d-flex mb-4">
            <v-btn icon variant="text" size="small" color="white" class="mx-1">
              <v-icon>mdi-instagram</v-icon>
            </v-btn>
            <v-btn icon variant="text" size="small" color="white" class="mx-1">
              <v-icon>mdi-facebook</v-icon>
            </v-btn>
            <v-btn icon variant="text" size="small" color="white" class="mx-1">
              <v-icon>mdi-pinterest</v-icon>
            </v-btn>
            <v-btn icon variant="text" size="small" color="white" class="mx-1">
              <v-icon>mdi-youtube</v-icon>
            </v-btn>
          </div>

          <a
            href="mailto:hello@travel4purpose.com"
            class="text-decoration-none text-white text-body-2 font-weight-medium mb-4"
          >
            hello@travel4purpose.com
          </a>

          <div class="d-flex flex-wrap justify-center ga-4">
            <v-card flat class="rounded-lg pa-2 d-flex align-center bg-grey-darken-3 text-white" width="150" link>
              <v-icon size="small" class="mr-2" color="blue-lighten-2">mdi-laptop</v-icon>
              <div class="text-caption font-weight-bold">Net Zero<br>Website</div>
            </v-card>

            <v-card flat class="rounded-lg pa-2 d-flex align-center bg-grey-darken-3 text-white" width="150" link>
              <v-icon size="small" class="mr-2" color="orange-lighten-2">mdi-leaf</v-icon>
              <div class="text-caption font-weight-bold">Carbon<br>Neutral</div>
            </v-card>
          </div>
        </v-col>

        <!-- Right Column -->
        <v-col cols="12" md="4" class="d-flex justify-center justify-md-end">
          <v-btn
            color="blue-darken-2"
            size="x-large"
            class="text-white font-weight-bold rounded-lg elevation-4"
            to="/trips"
          >
            Explore Trips
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </v-col>
      </v-row>

      <v-divider class="my-8 border-opacity-25"></v-divider>

      <!-- Footer Links -->
      <v-row class="text-caption text-grey-lighten-2 text-center text-md-start">
        <v-col cols="12" md="8">
          <div class="d-flex flex-wrap justify-center justify-md-start ga-2">
            <a
              v-for="link in footerLinks"
              :key="link.text"
              :href="link.href"
              class="text-decoration-none text-white text-uppercase font-weight-bold footer-link"
            >
              {{ link.text }}
            </a>
          </div>
        </v-col>
        <v-col cols="12" md="4" class="text-md-end text-center mt-4 mt-md-0">
          <p class="mb-0">COPYRIGHT {{ currentYear }} TRAVEL4PURPOSE. ALL RIGHTS RESERVED</p>
        </v-col>
      </v-row>
    </v-container>

    <!-- Scroll To Top -->
    <v-fab-transition>
      <v-btn
        v-show="showFab"
        color="orange-darken-1"
        fab
        size="large"
        class="mb-4 mr-4"
        style="position: fixed; bottom: 0; right: 0;"
        @click="scrollTop"
      >
        <v-icon>mdi-arrow-up</v-icon>
      </v-btn>
    </v-fab-transition>
  </v-footer>

</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"

const showFab = ref(false)
const currentYear = new Date().getFullYear()

const footerLinks = [
  { text: 'TRIPS', href: '#' },
  { text: 'ACCOMMODATIONS', href: '#' },
  { text: 'SPECIAL OCCASIONS', href: '#' },
  { text: 'ABOUT US', href: '#' },
  { text: 'CONTACT US', href: '#' },
  { text: 'TERMS & CONDITIONS', href: '#' },
  { text: 'PRIVACY POLICY', href: '#' },
  { text: 'RESPONSIBLE TRAVEL POLICY', href: '#' },
  { text: 'PLAN YOUR TRIP', href: '#' },
]

const handleScroll = () => {
  showFab.value = window.scrollY > 100
}

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
})

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})



    const logos= [
      { src: '/images/Economadic.png', alt: 'Ecomadic', link: '#' },
      { src: '/images/yugen.png', alt: 'Logo Y', link: '#' },
      { src: '/images/AltruisticTraveller.png', alt: 'Altruistic Traveller', link: '#' },
      { src: '/images/bootsonground.jpeg', alt: 'Boots On The Ground', link: '#' },
      { src: '/images/tripadvisor.png', alt: 'TripAdvisor', link: '#' },
    ];
 

  

const trips= [
      { 
        title: 'Masai Mara Safari Adventure', 
        location: 'Rift Valley, Kenya', 
        price: 'USD 999', 
        image: '/images/maasaimara.jpg', // Placeholder
        link: '#' 
      },
      { 
        title: 'Lamu Old Town Cultural Escape', 
        location: 'Lamu Archipelago, Coast', 
        price: 'USD 450', 
        image: '/images/lamuoldtown.jpg', // Placeholder
        link: '#'
      },
      { 
        title: 'Mount Kenya Trekking Expedition', 
        location: 'Central Kenya', 
        price: 'USD 1200', 
        image: '/images/mount-kenya.jpg', // Placeholder
        link: '#' 
      },
      { 
        title: 'Diani Beach Relaxation Package', 
        location: 'South Coast, Kenya', 
        price: 'USD 780', 
        image: '/images/dianibeach.jpg', // Placeholder
        link: '#' 
      },
      { 
        title: 'Amboseli Elephant Sanctuary', 
        location: 'Southern Kenya', 
        price: 'USD 890', 
        image: '/images/amboseli.jpg', // Placeholder
        link: '#' 
      },
      { 
        title: 'Lake Nakuru Bird Watching Tour', 
        location: 'Nakuru, Kenya', 
        price: 'USD 550', 
        image: '/images/lakenakuru.jpg', // Placeholder
        link: '#' 
      },
    ];




const experiences = [
  {
    title: "Wildlife Conservation Volunteering",
    description:
      "Support ethical wildlife programs while learning from experts.",
    img: "/images/elephant.jpg",
  },
  {
    title: "Youth Empowerment Teaching",
    description: "Impact young lives while exploring cultural immersion.",
    img: "/images/diani.jpg",
  },
  {
    title: "Eco-Sustainability Farm Projects",
    description: "Help build sustainable food systems with local communities.",
    img: "/images/zanzibar.jpg",
  },
];

const reviews = [
  {
    name: "Anna",
    country: "Germany",
    quote: "This was the most meaningful adventure of my life!",
  },
  {
    name: "Caleb",
    country: "USA",
    quote: "Life-changing and truly purpose-filled experience.",
  },
  {
    name: "Maria",
    country: "Spain",
    quote: "Loved every moment and learned so much!",
  },
];


// export default {
//   // footer script
//   data: () => ({
//     fab: false, // For scroll to top button visibility
//     footerLinks: [
//       { text: 'TRIPS', href: '#' },
//       { text: 'ACCOMMODATIONS', href: '#' },
//       { text: 'SPECIAL OCCASIONS', href: '#' },
//       { text: 'ABOUT US', href: '#' },
//       { text: 'CONTACT US', href: '#' },
//       { text: 'TERMS & CONDITIONS', href: '#' },
//       { text: 'PRIVACY POLICY', href: '#' },
//       { text: 'RESPONSIBLE TRAVEL POLICY', href: '#' },
//       { text: 'PLAN YOUR TRIP', href: '#' },
//     ],
//   }),

//   methods: {
//     // Methods for scroll to top button
//     onScroll(e) {
//       if (typeof window === 'undefined') return
//       // Use window.scrollY for better compatibility in modern browsers
//       const top = window.scrollY || e.target.scrollTop || 0 
//       this.fab = top > 20
//     },
//     toTop() {
//       // Use $vuetify.goTo() which is the correct method for scrolling in Vuetify
//       this.$vuetify.goTo(0, {
//         duration: 300,
//         offset: 0,
//         easing: 'easeInOutCubic',
//       })
//     },
//   },
// }
</script>

<style scoped>
.hero-section {
  position: relative;
  height: 85vh;
  width: 100%;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(80%);
  z-index: 1;
}

/* Dark gradient overlay above the video */
.hero-overlay {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.4));
  display: flex;
  align-items: center;
  justify-content: center;
}


.footer-link {
  transition: color 0.2s ease-in-out;
}
.footer-link:hover {
  color: #fff !important; /* Brighter white on hover */
}
</style>
