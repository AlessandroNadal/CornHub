<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons>
          <ion-back-button></ion-back-button>
          <div id="profile">
            <p>Cornuser67</p>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnDsS0RtBq1e6EnxSR4TREp986mAqPB5OBQQ&s"
                 alt="Corn User 67 profile picture">
          </div>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div id="messages">
        <div class="bubble left"></div>
        <div class="bubble left"></div>
        <div class="bubble right"></div>
        <div class="bubble left"></div>
        <div class="bubble right"></div>
        <div class="bubble right"></div>
        <div class="bubble left"></div>
        <div class="bubble right"></div>
        <div class="bubble left"></div>
      </div>
      <div id="search">
        <input type="text" placeholder="Message">
        <ion-icon :icon="micOutline"/>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-back-button {
  position: absolute;
}

#messages {
  display: flex;
  flex-direction: column;
  row-gap: 45px;
  padding: 0 20px;
}

.bubble {
  height: 50px;
  width: 45%;
  position: relative;
}

.bubble::after {
  content: "";
  display: inline-block;
  position: absolute;
  bottom: -30px;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 30px 30px 0 0;
  border-color: orange transparent transparent transparent;
  transform: rotate(0deg);
}

.right::after {
  right: 0;
  transform: rotate(90deg);
  border-color: white transparent transparent transparent;
}

.left {
  background-color: orange;
  border-radius: 15px 15px 15px 0;
}

.right {
  background-color: white;
  align-self: flex-end;
  border-radius: 15px 15px 0 15px;
}

#profile {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70px;
  width: 100%;
}

#profile > img {
  position: absolute;
  height: 55px;
  width: auto;
  border-radius: 50%;
  border: 1px solid #C6C6C6;
  right: 25px;
  top: 50%;
  transform: translateY(-50%);
}

#profile > p {
  height: fit-content;
  margin: 0;
}

#search {
  position: fixed;
  bottom: 5px;
  width: 100%;
  display: flex;
  column-gap: 15px;
  padding: 0 15px;
}

#search > input {
  width: 100%;
  border-radius: 25px;
  padding-left: 15px;
  border: 2px solid #ffa31a;;
  background-color: black;
  color: #ffa31a;
  font-family: "AirBnb Cereal", sans-serif;
}

#search > ion-icon {
  background: #ffa31a;
  border-radius: 50%;
  height: 27px;
  width: 27px;
  flex-shrink: 0;
  padding: 7px;
}

</style>

<script setup lang="ts">
import {IonBackButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage} from '@ionic/vue';
import {micOutline} from "ionicons/icons";
</script>