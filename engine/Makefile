CXX ?= g++
CXXFLAGS ?= -std=c++20 -Wall -Wextra -Werror -pedantic

.PHONY: test clean

test: build/rules_test
	./build/rules_test

build/rules_test: src/rules.cpp tests/rules_test.cpp include/rules.h
	mkdir -p build
	$(CXX) $(CXXFLAGS) -Iinclude src/rules.cpp tests/rules_test.cpp -o $@

clean:
	rm -f build/rules_test
