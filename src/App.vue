<script setup lang="ts">
import { ref } from 'vue';
import { Fight } from './fight';
import { Player } from './player';
import { Vardorvis } from './vardorvis';

const fight = new Fight()
const player = new Player()
const vardorvis = new Vardorvis()

const fightDurations: Array<number> = []

const avg = ref(0)
const shortest = ref(99999999999999999999)
const speedrunPercent = ref(0)

const playerAtk = ref(0)
const slashBonus = ref(0)
const specSlashBonus = ref(0)
const maxHit = ref(0)
const maxSpecHit = ref(0)

const simQuantity = ref(0)


const sim = (quantity: number) => {
  player.atk = playerAtk.value
  player.accBonus = slashBonus.value
  player.specAccbonus = specSlashBonus.value
  player.maxHit = maxHit.value
  player.specMaxHit = maxSpecHit.value

  for (let i = 0; i < quantity; i++) {
    const duration = fight.simulate(player, vardorvis)
    fightDurations.push(duration)
  }

  let sumSpeedrun = 0
  let sum = 0

  for (let index = 0; index < fightDurations.length; index++) {
    const duration = fightDurations[index]!

    sum += duration
    if (shortest.value > duration) shortest.value = duration
    if (duration < 55) sumSpeedrun++
  }

  avg.value = sum / fightDurations.length
  speedrunPercent.value = sumSpeedrun / fightDurations.length * 100
}
</script>

<template>
<h1>
  Vardorvis speedrun simulator
</h1>

<div>
  Values should be entered boosted. The calculator assumes the use of piety, 4 burning claw specs to start the fight,
  and no tick loss. Vardorvis is assumed to have 60% accuracy against the player, so players with lower defense may find
  it innacurate.
  <p>Player attack: <input type="text" name="" id="" v-model="playerAtk"></p>
  <p>Player slash bonus: <input type="text" name="" id="" v-model="slashBonus"></p>
  <p>Player slash bonus (with burning claws): <input type="text" name="" id="" v-model="specSlashBonus"></p>
  <p>Player max hit: <input type="text" name="" id="" v-model="maxHit"></p>
  <p>Player max hit (with burning claws but no spec): <input type="text" name="" id="" v-model="maxSpecHit"></p>
</div>



<span>
  <button type="button" @click="sim(100000)">
    Simulate Fight
  </button>
  <input type="text" name="" id="" v-model="simQuantity"> times
</span>

<div>
  Average fight length: {{ avg }}
</div>
<div>
  Shortest fight: {{ shortest }}
</div>
<div>
  Percent of fights leading to gm task: {{ speedrunPercent }} %
</div>
</template>

<style>
html {
  background-color: #222222;
  color: white;
}

input {
  background-color: #444444;
  color: white
}

button {
  background-color: #444444;
  color: white
}
</style>
