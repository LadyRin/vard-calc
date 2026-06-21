import { getRandomInt } from './util'

export class Player {
  maxHit = 64
  atk = 116
  accBonus = 203

  specAccbonus = 125
  specMaxHit = 37

  effectiveAtk = Math.floor(this.atk * 1.2) + 8

  specDmg = (enemyDef: number, enemyStyleDef: number) => {
    const defRoll = (enemyDef + 9) * (enemyStyleDef + 64)

    const roll1 = Math.random() <= this.getHitchance(this.specAccbonus, defRoll)
    if (roll1) {
      const dmgMult = Math.random() + 0.75
      const dmg = Math.floor(this.specMaxHit * dmgMult)
      const burn = this.roll(3, 0.15) * 10
      return Math.floor(0.25 * dmg) + Math.floor(0.25 * dmg) + Math.floor(0.5 * dmg) + burn
    }

    const roll2 = Math.random() <= this.getHitchance(this.specAccbonus, defRoll)
    if (roll2) {
      const dmgMult = Math.random() + 0.5
      const dmg = Math.floor(this.specMaxHit * dmgMult)
      const burn = this.roll(2, 0.3) * 10
      return Math.floor(0.5 * dmg) + Math.floor(0.5 * dmg) + burn
    }

    const roll3 = Math.random() <= this.getHitchance(this.specAccbonus, defRoll)
    if (roll3) {
      const dmgMult = Math.random() + 0.25
      const burn = this.roll(1, 0.45) * 10
      return Math.floor(this.specMaxHit * dmgMult) + burn
    }

    const random = Math.random()
    if (random <= 0.2) return 0
    else if (random <= 0.6) return 1
    else return 2
  }

  calcDmg = (enemyDef: number, enemyStyleDef: number) => {
    const defRoll = (enemyDef + 9) * (enemyStyleDef + 64)

    const hitchance = this.getHitchance(this.getAttackRoll(this.accBonus), defRoll)

    if (Math.random() > hitchance) {
      return 0
    } else {
      const dmgRoll = getRandomInt(0, this.maxHit)
      if (dmgRoll == 0) return 1

      return dmgRoll
    }
  }

  getAttackRoll = (accBonus: number) => {
    return Math.floor(this.effectiveAtk * (accBonus + 64))
  }

  getHitchance(accBonus: number, defRoll: number) {
    const attackRoll = this.getAttackRoll(accBonus)
    let hitchance
    if (attackRoll > defRoll) {
      hitchance = 1 - (defRoll + 2) / (2 * (attackRoll + 1))
    } else {
      hitchance = attackRoll / (2 * (defRoll + 1))
    }
    return hitchance
  }

  roll(n: number, chance: number) {
    let res = 0
    for (let i = 0; i < n; i++) {
      if (Math.random() < chance) res++
    }
    return res
  }
}
