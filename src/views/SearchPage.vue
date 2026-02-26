<template>
  <ion-page>
    <ion-content>
      <form id="form">
        <input id="search" type="text" placeholder="Search" name="name">
      </form>
      <section id="history">
        <div>
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>CornUser67</p>
          <button>Follow</button>
        </div>
        <div>
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>John Corn</p>
          <button>Follow</button>
        </div>
        <div>
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>Pepe Pepino</p>
          <button>Follow</button>
        </div>
        <div>
          <ion-img src="https://cdn-icons-png.flaticon.com/256/8856/8856305.png"/>
          <p>Corn Superman</p>
          <button>Follow</button>
        </div>
      </section>
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-content {
  text-align: center;
}

input {
  margin-top: 25px;
  padding: 5px 20px;
  background-color: var(--ion-background-color, #fff);
  color: #C6C6C6;
  border: 1px solid #C6C6C6;
}

#history {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
}

#history > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 75%;
}

#history > div > ion-img {
  width: 50px;
  height: 50px;
  padding: 5px;
  border-radius: 50%;
  border: 2px solid #C6C6C6;
  overflow: hidden;
}

#history > div > p {
  margin-left: 25px;
  margin-right: auto;
}

#history > div > button {
  width: 70px;
  height: 25px;
  background: #ffa31a;
  color: blacK;
  font-family: Inter, sans-serif;
  border-radius: 3px;
}

</style>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
} from '@ionic/vue';


const checkParams = () => {
  const params = new URLSearchParams(window.location.search);
  const query = params.get("name");

  if (query == null) {
    return;
  }

  const history = document.getElementById("history");
  if (history == null) {
    return;
  }

  document.getElementById("search").value = query;

  let i = 0;
  while (i != history.children.length) {
    console.log(i);
    const entry = history.children[i];
    const name = entry.children[1].innerHTML.toLowerCase();
    console.log(name);
    if (!name.includes(query)) {
      history.removeChild(entry);
      continue;
    }

    i++;
  }
}

window.onload = () => {
  checkParams();
}


</script>