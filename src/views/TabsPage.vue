<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title id="title-corn">Corn<span id="title-hub">hub</span></ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-tabs ref="tabs">
        <ion-router-outlet/>

        <ion-tab-bar slot="bottom">
          <ion-tab-button tab="profile" href="/profile">
            <ion-icon :icon="personOutline"/>
          </ion-tab-button>
          <ion-tab-button tab="search" href="/search">
            <ion-icon :icon="searchOutline"/>
          </ion-tab-button>
          <ion-tab-button tab="videos" href="/videos">
            <ion-icon :icon="videocamOutline"/>
          </ion-tab-button>
          <ion-tab-button tab="messages" href="/messages">
            <ion-icon :icon="chatbubbleOutline"/>
          </ion-tab-button>
        </ion-tab-bar>
      </ion-tabs>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonRouterOutlet,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import {personOutline, searchOutline, videocamOutline, chatbubbleOutline} from 'ionicons/icons';

const tabs = ref();

</script>
import '@ionic/vue/css/palettes/dark.always.css';
<style scoped>

@font-face {
  font-family: "AirBnb Cereal";
  src: url("../assets/fonts/airbnb-cereal/AirbnbCereal_W_Bd.otf");
}

ion-toolbar {
  text-align: center;
}

#title-corn {
  font-size: 30px;
  font-family: "AirBnb Cereal", sans-serif;
}

#title-corn > span {
  color: black;
  background-color: #ffa31a;
  padding: 0 10px;
  border-radius: 5px;
  margin-left: 5px;
}
</style>