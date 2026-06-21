import type { Player } from './player'
import type { Vardorvis } from './vardorvis'

export class Fight {
  tickCount = 0
  playerAtkCooldown = 0
  vardorvisAtkCooldown = 0
  specCount = 0

  simulate(player: Player, vardorvis: Vardorvis) {
    while (vardorvis.hp > 0 && this.tickCount < 200) {
      if (this.playerAtkCooldown <= 0) {
        if (this.specCount != 0) {
          vardorvis.hp -= player.specDmg(vardorvis.getDefense(), vardorvis.styleDefense)
          this.playerAtkCooldown += 4
          this.specCount--
        } else {
          vardorvis.hp -= player.calcDmg(vardorvis.getDefense(), vardorvis.styleDefense)
          this.playerAtkCooldown += 5
        }
      }

      if (this.vardorvisAtkCooldown <= 0 && vardorvis.hp > 0) {
        vardorvis.lifesteal()
        this.vardorvisAtkCooldown += 5
      }

      this.tickCount++
      this.playerAtkCooldown--
      this.vardorvisAtkCooldown--
    }

    //time for vardorvis to go through his death animation
    this.tickCount += 4

    const result = this.tickCount * 0.6
    this.tickCount = 0
    this.playerAtkCooldown = 0
    this.vardorvisAtkCooldown = 0
    this.specCount = 0
    vardorvis.hp = 700

    return result
  }
}
