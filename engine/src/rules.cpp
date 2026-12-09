#include "rules.h"

#include <stdexcept>

namespace mahjong {

int raise_bonus_han(int stake) {
  if (stake < 1000 || stake % 1000 != 0) {
    throw std::invalid_argument(
        "Raise stake must be a positive multiple of 1000 points.");
  }

  int multiplier = stake / 1000;
  int doublings = 0;
  while (multiplier >= 2) {
    multiplier /= 2;
    ++doublings;
  }
  return doublings * 2;
}

}  // namespace mahjong
