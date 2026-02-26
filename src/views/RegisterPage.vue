<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons>
          <ion-back-button slot="login"/>
          <ion-title id="title-corn">Corn<span id="title-hub">hub</span></ion-title>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <form>
        <input type="text" placeholder="Username">
        <input type="text" placeholder="Email">
        <input type="password" placeholder="Password">
        <div id="separator"></div>
        <button><span class="icon google"></span>Sign up with Google</button>
        <button><span class="icon twitter"></span>Sign up with X</button>
        <div id="options">
          <a href="/login">Sign up</a>
        </div>
      </form>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton, IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/vue';

</script>

<style scoped>
ion-toolbar {
  display: flex;
  flex-direction: column;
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

form > div > ion-button {
  color: #ffa31a;
  text-decoration: none;
  font-size: 14px;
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

.google {
  background: url("https://www.svgrepo.com/show/475656/google-color.svg") no-repeat 50% 50%;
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