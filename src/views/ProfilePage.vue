<template>
  <ion-page>
    <ion-content>
      <section id="info">
        <div>
          <div id="profile-pic">
            <ion-img
                src="https://media.licdn.com/dms/image/v2/C5103AQH7yvmIkbC4rA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1517592572404?e=2147483647&v=beta&t=FgX_-5L8125rrp9xnkShHFGY6KvtTP7gx4nIi_ZHG_k"/>
          </div>
          <div id="profile-name">
            <h1>John corn</h1>
            <hr/>
            <h2>Agricultor</h2>
          </div>
        </div>
        <div>
          <p>Joven apasionado por las tecnologías de IA sobre el maíz</p>
        </div>
      </section>
      <hr style="margin: auto;">
      <section id="posts">
        <div style="background-image: url('https://previews.123rf.com/images/likephotoman/likephotoman1209/likephotoman120900201/15220858-a-wall-of-corn-stalks-full-of-corn-in-vertical-format.jpg')"></div>
        <div style="background-image: url('https://www.shutterstock.com/shutterstock/photos/2355409987/display_1500/stock-photo-vertical-shot-of-corn-cob-in-the-field-under-a-blue-summer-sky-2355409987.jpg')"></div>
        <div style="background-image: url('https://previews.123rf.com/images/ab7272/ab72722110/ab7272211000119/176173956-ear-of-corn-close-up-corn-plant-or-maize-in-the-field-waiting-for-harvest-selective-focus.jpg')"></div>
        <div style="background-image: url('https://previews.123rf.com/images/ab7272/ab72722110/ab7272211000119/176173956-ear-of-corn-close-up-corn-plant-or-maize-in-the-field-waiting-for-harvest-selective-focus.jpg')"></div>
        <div style="background-image: url('https://st.depositphotos.com/27201292/51341/i/1600/depositphotos_513415442-stock-photo-vertical-shot-corn-green-leaves.jpg')"></div>
        <div style="background-image: url('https://www.shutterstock.com/image-photo/field-corn-bloom-cobs-600w-2627998929.jpg')"></div>
        <div style="background-image: url('https://static.vecteezy.com/system/resources/previews/067/935/191/large_2x/brownish-burnt-corn-for-snack-on-solid-vertical-story-blue-background-photo.JPG')"></div>
        <div style="background-image: url('https://media.istockphoto.com/id/172988841/photo/close-up-of-corn-stalk-in-bloom-in-a-sunny-corn-field.jpg?s=612x612&w=0&k=20&c=tvTE__orA-lSOjhk3hPx-FOkVd2M541ZIYD1SBtO21U=')"></div>
        <div style="background-image: url('https://media.istockphoto.com/id/1022742032/photo/the-corn-in-the-field.jpg?s=612x612&w=0&k=20&c=_xlQn0baUAwamk1mFHMapewlguwDQNPb0YLUiUK3FpM=')"></div>
        <div style="background-image: url('https://saltpepperskillet.com/wp-content/uploads/simple-sauteed-corn-vertical-683x1024.jpg')"></div>
        <div style="background-image: url('https://media.istockphoto.com/id/165855076/photo/golden-ripe-corn-closeup.jpg?s=612x612&w=0&k=20&c=Lw0cgEwHW-kcNRwOEEy6SQZtJnrrtSo0l5mt1UkTVR4=')"></div>
        <div style="background-image: url('https://thumbs.dreamstime.com/b/full-view-corn-crown-ripening-stalk-sunny-fall-day-vertical-corn-ripening-336097866.jpg')"></div>
        <div style="background-image: url('https://images.stockcake.com/public/8/3/e/83e0eaa9-0fd9-4747-8489-d1bae12cbed9_large/yellow-corn-cob-stockcake.jpg')"></div>
        <div style="background-image: url('https://images.pexels.com/photos/33813482/pexels-photo-33813482/free-photo-of-close-up-shot-of-fresh-yellow-corn-cob.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500')"></div>
        <div style="background-image: url('https://thumbs.dreamstime.com/b/vertical-corn-cobs-pair-fresh-cob-white-background-corncob-also-called-central-core-ear-maize-part-which-121342047.jpg')"></div>
      </section>
    </ion-content>
  </ion-page>
</template>

<style scoped>
h1 {
  font-size: 24px;
  margin: 0;
}

h2 {
  font-size: 20px;
  margin: 0;
}

p {
  font-size: 14px;
  padding: 0 15px;
}

#info {
  margin-top: 25px;
  padding: 0 25px;
}

#info > div:first-child {
  display: flex;
  column-gap: 25px;
  padding: 0 25px;
  align-items: center;
}

#profile-name {
  width: 50%;
}

#profile-pic > ion-img {
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
}

hr {
  background-color: #C6C6C6;
  margin: 5px 0;
  width: 90%;
}

#posts {
  display: flex;
  align-content: space-between;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 56px;
  row-gap: 5px;
  column-gap: 5px;
  margin-top: 25px;
}

#posts > div {
  height: 150px;
  width: 30%;
  background-color: #2F2F2F;
  border: 2px solid white;
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
}

</style>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
  IonImg
} from '@ionic/vue';

</script>