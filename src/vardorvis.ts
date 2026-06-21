export class Vardorvis {
  hp: number = 700
  styleDefense: number = 65

  getMaxHit = () => {}

  getDefense = () => {
    return 0.1 * this.hp + 145
  }

  lifesteal = () => {
    if (Math.random() < 0.6) {
      this.hp += 5
    }
  }
}
