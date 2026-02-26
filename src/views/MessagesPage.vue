<template>
  <ion-page>
    <ion-content>
      <section id="history">
        <ion-button router-link="/messages/cornuser67">
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>CornUser67</p>
          <button>Follow</button>
        </ion-button>
        <ion-button router-link="/messages/johncorn">
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>John Corn</p>
          <button>Follow</button>
        </ion-button>
        <ion-button router-link="/messages/pepepepino">
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>Pepe Pepino</p>
          <button>Follow</button>
        </ion-button>
        <ion-button router-link="/messages/cornsuperman">
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>Corn Superman</p>
          <button>Follow</button>
        </ion-button>
      </section>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {IonContent, IonPage, IonButton} from '@ionic/vue';
</script>


<style scoped>
ion-tab-bar {
  height: 100%;
  padding-top: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
}

ion-button {
  --background: transparent;
  color: white;
}

ion-tab-button {
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  width: 100vw !important;
  max-width: 100vw;
}

ion-tab-button > ion-img {
  width: 50px;
  height: 50px;
  padding: 5px;
  border-radius: 50%;
  border: 2px solid #C6C6C6;
  overflow: hidden;
}

ion-tab-button > p {
  margin-left: 25px;
  margin-right: auto;
}

ion-tab-button > button {
  width: 70px;
  height: 25px;
  background: #ffa31a;
  color: blacK;
  font-family: Inter, sans-serif;
  border-radius: 3px;
}

#history {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
}

#history > ion-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 75%;
}

#history > ion-button > ion-img {
  width: 50px;
  height: 50px;
  padding: 5px;
  border-radius: 50%;
  border: 2px solid #C6C6C6;
  overflow: hidden;
}

#history > ion-button > p {
  margin-left: 25px;
  margin-right: auto;
}

#history > ion-button > button {
  width: 70px;
  height: 25px;
  background: #ffa31a;
  color: blacK;
  font-family: Inter, sans-serif;
  border-radius: 3px;
}
</style>