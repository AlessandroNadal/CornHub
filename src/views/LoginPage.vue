<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title id="title-corn">Corn<span id="title-hub">hub</span></ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <form id="form">
        <input type="text" placeholder="Email" required>
        <input type="password" placeholder="Password" required>
        <div id="separator"></div>
        <a class="outericon" href="https://discord.com/oauth2/authorize?client_id=877559842036940861&response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A8100%2Fvideos&scope=identify+email"><span class="icon google"></span>Log in with Discord</a>
        <a class="outericon"><span class="icon twitter"></span>Log in with X</a>
        <div id="options">
          <a href="/videos">Log in</a>
          OR
          <ion-button router-link="/register">Register</ion-button>
        </div>
        <ion-button id="forgot-password" router-link="/recover-password">Forgot password?</ion-button>

      </form>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar} from '@ionic/vue';
</script>
<style scoped>
ion-back-button {
  position: absolute;
}
form {
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 80%;
  row-gap: 25px;
  margin: auto;
  padding-top: 40%;
}

#options {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-right: auto;
  justify-content: space-between;
  width: 80%;
}

ion-button {
  color: #ffa31a;
  text-decoration: none;
  font-size: 14px;
  --background: transparent !important;
}

form > div > a {
  width: fit-content;
  border: none;
  background-color: #ffa31a;
  color: blacK;
  font-family: sans-serif;
  font-weight: bold;
  padding: 15px 20px;
  text-decoration: none;
  text-wrap: nowrap;
}
.outericon {
  width: 100%;
  border: 1px solid #c6c6c6;
  height: fit-content;
  display: flex;justify-content: center;
  column-gap: 15px;
  padding: 10px;
  text-decoration: none;
  color: white;
}

.google {
  background: url("https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-white-icon.png") no-repeat 50% 50%;
  background-size: 21px 21px;
  display: inline-block;
  height: 21px;
  width: 21px;
}

.twitter {
  background: url("https://raw.githubusercontent.com/ant-design/ant-design-icons/05fa2ecef7d14382878b8639a4a260513f466c19/packages/icons-svg/svg/filled/x.svg") no-repeat 50% 50%;
  background-size: 21px 21px;
  display: inline-block;
  color: white;
  height: 21px;
  width: 21px;
}

#forgot-password {
  margin-right: auto;
  font-size: 14px;
}

#separator {
  width: 60%;
  height: 1px;
  background-color: #2F2F2F;
  position: relative;
}

#separator::after {
  content: "OR";
  display: inline-block;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

input[type="text"], input[type="password"], button {
  background: transparent;
  border: 1px solid #C6C6C6;
  font-family: Inter, sans-serif;
  font-size: 14px;
  padding: 10px;
  width: 100%;
}

button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  column-gap: 15px;
}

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