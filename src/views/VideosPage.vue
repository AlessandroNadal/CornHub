<template>
  <ion-page>
    <ion-content>
      <swiper
          direction="vertical"
          :slides-per-view="1"
          :space-between="0"
          :mousewheel="true"
          class="reels-swiper"
      >
        <swiper-slide
            v-for="(reel, index) in reels"
            :key="index"
            class="reel-slide"
        >
          <div class="video-container">
            <video
                :src="reel.video"
                autoplay
                loop
                muted
                playsinline
                class="reel-video"
            ></video>

            <!-- Overlay UI -->
            <div class="overlay">
              <div class="bottom-info">
                <h3>@{{ reel.username }}</h3>
                <p>{{ reel.caption }}</p>
              </div>

              <div class="right-actions">
                <ion-icon :icon="heartOutline"/>
                <ion-icon :icon="chatbubbleOutline"/>
                <ion-icon :icon="paperPlaneOutline"/>
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.reels-swiper {
  height: 100vh;
}

.reel-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: black;
}

.video-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.reel-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 20px;
  color: white;
  bottom: 100px;
}

.right-actions {
  display: flex;
  flex-direction: column;
  gap: 20px;
  font-size: 28px;
  margin-bottom: 50px;
}

.bottom-info {
  max-width: 75%;
}

.bottom-info h3 {
  margin: 0;
  font-size: 16px;
}

.bottom-info p {
  margin: 5px 0 0;
  font-size: 14px;
}
</style>

<script setup lang="ts">
import {IonContent, IonIcon, IonPage} from '@ionic/vue';
import {Swiper, SwiperSlide} from "swiper/vue";
import "swiper/css";
import {chatbubbleOutline, heartOutline, paperPlaneOutline} from "ionicons/icons";

const reels = [
  {
    username: "Pepe Pepino",
    caption: "Maiz 🤤",
    video: "https://www.shutterstock.com/shutterstock/videos/3723063661/preview/stock-footage-fresh-and-ripe-corn-rotate-background-vertical-footage.webm",
  },
  {
    username: "Corn Superman",
    caption: "💪",
    video: "https://www.shutterstock.com/shutterstock/videos/3984860377/preview/stock-footage-corn-growing-in-the-garden-selective-focus.webm",
  },
  {
    username: "John Corn",
    caption: "Cosecha de hoy",
    video: "https://www.shutterstock.com/shutterstock/videos/3822886445/preview/stock-footage-farmer-overseeing-the-corn-grain-unload-slow-motion-combine-harvesting-corn-and-unloading-grains.webm",
  },
];
</script>