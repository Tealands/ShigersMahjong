#include "rules.h"

#include <cassert>
#include <stdexcept>

int main() {
  assert(mahjong::raise_bonus_han(1000) == 0);
  assert(mahjong::raise_bonus_han(2000) == 2);
  assert(mahjong::raise_bonus_han(3000) == 2);
  assert(mahjong::raise_bonus_han(4000) == 4);
  assert(mahjong::raise_bonus_han(8000) == 6);

  for (const int invalid_stake : {0, 999, 1001, -1000}) {
    try {
      mahjong::raise_bonus_han(invalid_stake);
      assert(false && "invalid raise stake should throw");
    } catch (const std::invalid_argument&) {
    }
  }
}
