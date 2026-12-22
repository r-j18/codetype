// Topic 7: Bit Manipulation & Math (Band 1 — Foundations)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_07_BIT_MATH = {
  id: "07_bit_math",
  codeId: "cpp-bit-math",
  title: "Bit Manipulation & Math",
  shortTitle: "Bits & Math",
  band: 1,
  order: 5,
  subtopics: [
    {
      id: "bm-digits-rev",
      topicId: "07_bit_math",
      title: "Digits & Int Reversal",
      flashcards: [
        {
          title: "Extract & Drop Digit",
          blueprintIds: ["bm-last-dig", "bm-drop-dig", "bm-while-digits", "bm-sum-dig-step"],
          rows: [
            { code: "int d = n % 10;", note: "last digit" },
            { code: "n /= 10;", note: "drop digit" }
          ],
          gotchas: ["Loop while (n > 0) runs O(log₁₀ n) times"]
        },
        {
          title: "Append Digit",
          blueprintIds: ["bm-push-dig", "bm-rev-step"],
          rows: [{ code: "rev = rev * 10 + d;", note: "build reverse" }],
          gotchas: ["Check overflow before multiplying by 10"]
        },
        {
          title: "Overflow Guard",
          blueprintIds: ["bm-overflow-guard"],
          rows: [{ code: "if (rev > INT_MAX / 10 || rev < INT_MIN / 10) return 0;", note: "32-bit guard" }],
          gotchas: ["Check BEFORE computing rev * 10 + d"]
        },
        {
          title: "Half-Reverse Palindrome",
          blueprintIds: ["bm-half-rev-while", "bm-half-pal-ret"],
          rows: [
            { code: "while (x > rev) { rev = rev * 10 + x % 10; x /= 10; }", note: "reverse half" },
            { code: "return x == rev || x == rev / 10;", note: "even or odd" }
          ],
          gotchas: ["Handles negative/trailing-0 cases first"]
        }
      ],
      blueprints: [
        {
          id: "bm-last-dig",
          subtopicId: "bm-digits-rev",
          tier: 1,
          bundlePool: "BIT_MATH_BUNDLES",
          givenTpl: "int {{n}} (>= 0)",
          promptTpl: "Declare int {{rem}} as the last decimal digit of {{n}} (use % 10).",
          chunkTpls: ["int {{rem}} = ", "{{n}} % 10;"]
        },
        {
          id: "bm-drop-dig",
          subtopicId: "bm-digits-rev",
          tier: 1,
          pool: { n: ["n", "num", "x"] },
          givenTpl: "int {{n}}",
          promptTpl: "Remove the last decimal digit from {{n}} in place (use /= 10).",
          chunkTpls: ["{{n}} /= ", "10;"]
        },
        {
          id: "bm-push-dig",
          subtopicId: "bm-digits-rev",
          tier: 1,
          pool: { rev: ["rev", "ans"], d: ["d", "rem"] },
          givenTpl: "int {{rev}}, int {{d}}",
          promptTpl: "Append decimal digit {{d}} to the end of reversed integer {{rev}}.",
          chunkTpls: ["{{rev}} = {{rev}} * 10 ", "+ {{d}};"]
        },
        {
          id: "bm-while-digits",
          subtopicId: "bm-digits-rev",
          tier: 2,
          pool: { n: ["n", "num", "x"] },
          givenTpl: "int {{n}} (> 0)",
          promptTpl: "Write the while loop header processing digits while {{n}} > 0.",
          chunkTpls: ["while ({{n}} > 0)"]
        },
        {
          id: "bm-sum-dig-step",
          subtopicId: "bm-digits-rev",
          tier: 2,
          pool: { sum: ["sum", "ans"], n: ["n", "num"] },
          givenTpl: "int {{sum}}, int {{n}}",
          promptTpl: "Add the last digit of {{n}} to {{sum}}, then divide {{n}} by 10 (one line).",
          chunkTpls: ["{{sum}} += {{n}} % 10; ", "{{n}} /= 10;"]
        },
        {
          id: "bm-rev-step",
          subtopicId: "bm-digits-rev",
          tier: 2,
          pool: { rev: ["rev", "ans"], n: ["n", "x"] },
          givenTpl: "int {{rev}}, int {{n}}",
          promptTpl: "Update {{rev}} = {{rev}} * 10 + {{n}} % 10 and drop the last digit via {{n}} /= 10 (one line).",
          chunkTpls: ["{{rev}} = {{rev}} * 10 + {{n}} % 10; ", "{{n}} /= 10;"]
        },
        {
          id: "bm-overflow-guard",
          subtopicId: "bm-digits-rev",
          tier: 3,
          pool: { rev: ["rev", "ans"] },
          givenTpl: "int {{rev}}",
          promptTpl: "Return 0 if {{rev}} would overflow 32-bit signed int on multiply-by-10 (check > INT_MAX / 10 or < INT_MIN / 10).",
          chunkTpls: ["if ({{rev}} > INT_MAX / 10 || ", "{{rev}} < INT_MIN / 10) ", "return 0;"]
        },
        {
          id: "bm-half-rev-while",
          subtopicId: "bm-digits-rev",
          tier: 3,
          pool: { x: ["x", "n"], rev: ["rev", "half"] },
          givenTpl: "int {{x}}, int {{rev}}",
          promptTpl: "For O(1)-space palindrome check, reverse half while {{x}} > {{rev}}: append {{x}} % 10 to {{rev}} and divide {{x}} by 10.",
          chunkTpls: ["while ({{x}} > {{rev}}) ", "{ {{rev}} = {{rev}} * 10 + {{x}} % 10; ", "{{x}} /= 10; }"]
        },
        {
          id: "bm-half-pal-ret",
          subtopicId: "bm-digits-rev",
          tier: 3,
          pool: { x: ["x", "n"], rev: ["rev", "half"] },
          givenTpl: "int {{x}}, int {{rev}}",
          promptTpl: "Return true if even-length {{x}} == {{rev}} or odd-length {{x}} == {{rev}} / 10.",
          chunkTpls: ["return {{x}} == {{rev}} || ", "{{x}} == {{rev}} / 10;"]
        }
      ]
    },
    {
      id: "bm-gcd-primes-mod",
      topicId: "07_bit_math",
      title: "GCD, Primes & Modulo",
      flashcards: [
        {
          title: "GCD & LCM",
          blueprintIds: ["bm-stl-gcd", "bm-lcm-safe"],
          rows: [
            { code: "int g = gcd(a, b);", note: "C++17 built-in" },
            { code: "int res = (a / gcd(a, b)) * b;", note: "overflow-safe" }
          ],
          gotchas: ["Divide by gcd(a, b) BEFORE multiplying by b"]
        },
        {
          title: "Euclidean Step",
          blueprintIds: ["bm-euclid-step"],
          rows: [{ code: "int r = a % b; a = b; b = r;", note: "loop while b != 0" }],
          gotchas: ["When b hits 0, a holds the GCD"]
        },
        {
          title: "Trial Division & Prime",
          blueprintIds: ["bm-prime-le1", "bm-trial-hdr", "bm-div-pair"],
          rows: [{ code: "for (int d = 2; d * d <= n; d++)", note: "up to √n" }],
          gotchas: ["Use d * d <= n; return false for n <= 1"]
        },
        {
          title: "Sieve Inner Loop",
          blueprintIds: ["bm-sieve-inner"],
          rows: [{ code: "for (int j = p * p; j <= n; j += p) isP[j] = false;", note: "start at p²" }],
          gotchas: ["Multiples below p² were already crossed off"]
        },
        {
          title: "Safe Modulo",
          blueprintIds: ["bm-mod-add", "bm-mod-sub-pos"],
          rows: [
            { code: "ans = (ans + x) % MOD;", note: "mod add" },
            { code: "ans = ((a - b) % MOD + MOD) % MOD;", note: "non-negative sub" }
          ],
          gotchas: ["Add + MOD before final % for subtraction"]
        }
      ],
      blueprints: [
        {
          id: "bm-mod-add",
          subtopicId: "bm-gcd-primes-mod",
          tier: 1,
          pool: { ans: ["ans", "sum", "res"], x: ["x", "val"] },
          givenTpl: "int {{ans}}, int {{x}}, int MOD",
          promptTpl: "Add {{x}} into {{ans}} modulo MOD (use ({{ans}} + {{x}}) % MOD).",
          chunkTpls: ["{{ans}} = ({{ans}} + {{x}}) ", "% MOD;"]
        },
        {
          id: "bm-stl-gcd",
          subtopicId: "bm-gcd-primes-mod",
          tier: 1,
          pool: { g: ["g", "d"], a: ["a", "x"], b: ["b", "y"] },
          givenTpl: "int {{a}}, int {{b}}",
          promptTpl: "Declare int {{g}} as the greatest common divisor of {{a}} and {{b}} (use C++17 gcd()).",
          chunkTpls: ["int {{g}} = ", "gcd({{a}}, {{b}});"]
        },
        {
          id: "bm-prime-le1",
          subtopicId: "bm-gcd-primes-mod",
          tier: 1,
          pool: { n: ["n", "num", "x"] },
          givenTpl: "int {{n}}",
          promptTpl: "Return false if {{n}} <= 1 at the start of a primality check.",
          chunkTpls: ["if ({{n}} <= 1) ", "return false;"]
        },
        {
          id: "bm-euclid-step",
          subtopicId: "bm-gcd-primes-mod",
          tier: 2,
          pool: [
            { key: "ab", a: "a", b: "b" },
            { key: "xy", a: "x", b: "y" }
          ],
          givenTpl: "int {{a}}, int {{b}}",
          promptTpl: "Write one Euclidean step: save int r = {{a}} % {{b}}, set {{a}} = {{b}}, set {{b}} = r (one line).",
          chunkTpls: ["int r = {{a}} % {{b}}; ", "{{a}} = {{b}}; {{b}} = r;"]
        },
        {
          id: "bm-trial-hdr",
          subtopicId: "bm-gcd-primes-mod",
          tier: 2,
          pool: { d: ["d", "i"], n: ["n", "num"] },
          givenTpl: "int {{n}}",
          promptTpl: "Write the trial-division for header running {{d}} from 2 while {{d}} * {{d}} <= {{n}}.",
          chunkTpls: ["for (int {{d}} = 2; ", "{{d}} * {{d}} <= {{n}}; ", "{{d}}++)"],
          chunkAltsTpls: [null, null, ["++{{d}})"]]
        },
        {
          id: "bm-lcm-safe",
          subtopicId: "bm-gcd-primes-mod",
          tier: 2,
          pool: { a: ["a", "x"], b: ["b", "y"], res: ["l", "res"] },
          givenTpl: "int {{a}} (> 0), int {{b}} (> 0)",
          promptTpl: "Declare int {{res}} as overflow-safer LCM using ({{a}} / gcd({{a}}, {{b}})) * {{b}}.",
          chunkTpls: ["int {{res}} = ", "({{a}} / gcd({{a}}, {{b}})) ", "* {{b}};"]
        },
        {
          id: "bm-sieve-inner",
          subtopicId: "bm-gcd-primes-mod",
          tier: 3,
          pool: { isP: ["isPrime", "prime"], p: ["p", "i"], n: ["n", "lim"] },
          givenTpl: "vector<bool> {{isP}}, int {{p}}, int {{n}}",
          promptTpl: "Mark multiples of prime {{p}} starting at {{p}} * {{p}} up to {{n}} (inclusive) as false in {{isP}}.",
          chunkTpls: ["for (int j = {{p}} * {{p}}; j <= {{n}}; j += {{p}}) ", "{{isP}}[j] = false;"]
        },
        {
          id: "bm-div-pair",
          subtopicId: "bm-gcd-primes-mod",
          tier: 3,
          pool: { n: ["n", "num"], d: ["d", "i"], cnt: ["cnt", "ans"] },
          givenTpl: "int {{n}}, int {{d}}, int {{cnt}}",
          promptTpl: "If {{n}} % {{d}} == 0, add 1 if {{d}} * {{d}} == {{n}} else add 2 to {{cnt}} (use ternary).",
          chunkTpls: ["if ({{n}} % {{d}} == 0) ", "{{cnt}} += ({{d}} * {{d}} == {{n}}) ? 1 : 2;"]
        },
        {
          id: "bm-mod-sub-pos",
          subtopicId: "bm-gcd-primes-mod",
          tier: 3,
          pool: { ans: ["ans", "res"], a: ["a", "x"], b: ["b", "y"] },
          givenTpl: "int {{a}}, int {{b}}, int MOD",
          promptTpl: "Declare int {{ans}} computing non-negative ({{a}} - {{b}}) modulo MOD (use (({{a}} - {{b}}) % MOD + MOD) % MOD).",
          chunkTpls: ["int {{ans}} = ", "(({{a}} - {{b}}) % MOD + MOD) ", "% MOD;"]
        }
      ]
    },
    {
      id: "bm-bit-masks",
      topicId: "07_bit_math",
      title: "Bit Check, Set, Clear & Toggle",
      flashcards: [
        {
          title: "Set, Clear & Toggle",
          blueprintIds: ["bm-set-bit", "bm-clear-bit", "bm-toggle-bit", "bm-copy-set-bit"],
          rows: [
            { code: "mask |= (1 << k);", note: "set · &= ~ clear" },
            { code: "mask ^= (1 << k);", note: "toggle bit k" }
          ],
          gotchas: ["Use 1LL << k when k >= 31"]
        },
        {
          title: "Check / Extract Bit",
          blueprintIds: ["bm-check-bit-if", "bm-extract-bit", "bm-odd-even"],
          rows: [{ code: "(mask >> k) & 1", note: "bit value 0 or 1" }],
          gotchas: ["Wrap & in parens because == binds tighter"]
        },
        {
          title: "All Subsets Mask",
          blueprintIds: ["bm-subset-loop", "bm-all-ones"],
          rows: [
            { code: "for (int mask = 0; mask < (1 << n); mask++)", note: "2ⁿ subsets" },
            { code: "int full = (1 << k) - 1;", note: "k ones" }
          ],
          gotchas: ["(1 << k) - 1 sets bits 0 through k - 1"]
        }
      ],
      blueprints: [
        {
          id: "bm-set-bit",
          subtopicId: "bm-bit-masks",
          tier: 1,
          bundlePool: "BIT_MATH_BUNDLES",
          givenTpl: "int {{mask}}, int {{k}}",
          promptTpl: "Set bit {{k}} to 1 in {{mask}} in place (use |= (1 << {{k}})).",
          chunkTpls: ["{{mask}} |= ", "(1 << {{k}});"]
        },
        {
          id: "bm-clear-bit",
          subtopicId: "bm-bit-masks",
          tier: 1,
          bundlePool: "BIT_MATH_BUNDLES",
          givenTpl: "int {{mask}}, int {{k}}",
          promptTpl: "Clear bit {{k}} to 0 in {{mask}} in place (use &= ~(1 << {{k}})).",
          chunkTpls: ["{{mask}} &= ", "~(1 << {{k}});"]
        },
        {
          id: "bm-toggle-bit",
          subtopicId: "bm-bit-masks",
          tier: 1,
          bundlePool: "BIT_MATH_BUNDLES",
          givenTpl: "int {{mask}}, int {{k}}",
          promptTpl: "Toggle (flip) bit {{k}} in {{mask}} in place (use ^= (1 << {{k}})).",
          chunkTpls: ["{{mask}} ^= ", "(1 << {{k}});"]
        },
        {
          id: "bm-check-bit-if",
          subtopicId: "bm-bit-masks",
          tier: 2,
          bundlePool: "BIT_MATH_BUNDLES",
          flipPool: "BIT_VAL_FLIPS",
          givenTpl: "int {{mask}}, int {{k}}",
          promptTpl: "Write the if header checking if bit {{k}} of {{mask}} {{word}} (use ({{mask}} >> {{k}}) & 1).",
          chunkTpls: ["if ((({{mask}} >> {{k}}) & 1) ", "{{op}} 0)"]
        },
        {
          id: "bm-extract-bit",
          subtopicId: "bm-bit-masks",
          tier: 2,
          bundlePool: "BIT_MATH_BUNDLES",
          givenTpl: "int {{n}}, int {{k}}",
          promptTpl: "Declare int {{bit}} equal to bit {{k}} (0 or 1) of {{n}} (use ({{n}} >> {{k}}) & 1).",
          chunkTpls: ["int {{bit}} = ", "({{n}} >> {{k}}) & 1;"]
        },
        {
          id: "bm-odd-even",
          subtopicId: "bm-bit-masks",
          tier: 2,
          pool: { n: ["n", "num", "x"], ok: ["isOdd", "odd"] },
          givenTpl: "int {{n}}",
          promptTpl: "Declare bool {{ok}} checking whether {{n}} is odd using bitwise AND (use ({{n}} & 1) != 0).",
          chunkTpls: ["bool {{ok}} = ", "({{n}} & 1) != 0;"]
        },
        {
          id: "bm-subset-loop",
          subtopicId: "bm-bit-masks",
          tier: 3,
          pool: { mask: ["mask", "m"], n: ["n", "sz"] },
          givenTpl: "int {{n}}",
          promptTpl: "Write the for header iterating every subset bitmask {{mask}} from 0 to (1 << {{n}}) - 1.",
          chunkTpls: ["for (int {{mask}} = 0; ", "{{mask}} < (1 << {{n}}); ", "{{mask}}++)"],
          chunkAltsTpls: [null, null, ["++{{mask}})"]]
        },
        {
          id: "bm-copy-set-bit",
          subtopicId: "bm-bit-masks",
          tier: 3,
          pool: { mask: ["mask", "state"], next: ["nxt", "nextMask"], i: ["i", "k"] },
          givenTpl: "int {{mask}}, int {{i}}",
          promptTpl: "Declare int {{next}} equal to {{mask}} with bit {{i}} turned on (use {{mask}} | (1 << {{i}})).",
          chunkTpls: ["int {{next}} = ", "{{mask}} | (1 << {{i}});"]
        },
        {
          id: "bm-all-ones",
          subtopicId: "bm-bit-masks",
          tier: 3,
          pool: { full: ["full", "allOnes"], k: ["k", "n"] },
          givenTpl: "int {{k}}",
          promptTpl: "Declare int {{full}} with its lowest {{k}} bits set to 1 (use (1 << {{k}}) - 1).",
          chunkTpls: ["int {{full}} = ", "(1 << {{k}}) - 1;"]
        }
      ]
    },
    {
      id: "bm-xor-tricks",
      topicId: "07_bit_math",
      title: "XOR & n & (n - 1) Tricks",
      flashcards: [
        {
          title: "XOR Cancel",
          blueprintIds: ["bm-xor-acc", "bm-single-num-loop", "bm-missing-xor"],
          rows: [{ code: "ans ^= x;", note: "pairs cancel" }],
          gotchas: ["x ^ x == 0 and x ^ 0 == x"]
        },
        {
          title: "Clear Lowest Set Bit",
          blueprintIds: ["bm-clear-lsb", "bm-kernighan-loop"],
          rows: [{ code: "n &= (n - 1);", note: "strip LSB" }],
          gotchas: ["Loop while n > 0 counts set bits"]
        },
        {
          title: "Popcount Built-in",
          blueprintIds: ["bm-popcount-builtin"],
          rows: [{ code: "int cnt = __builtin_popcount(n);", note: "count 1-bits" }],
          gotchas: ["Use __builtin_popcountll for long long"]
        },
        {
          title: "Power of Two",
          blueprintIds: ["bm-pow2-check"],
          rows: [{ code: "n > 0 && (n & (n - 1)) == 0", note: "guard n > 0" }],
          gotchas: ["Guard n > 0 because 0 & -1 == 0"]
        },
        {
          title: "Isolate Lowest 1-Bit",
          blueprintIds: ["bm-lowest-set-bit"],
          rows: [{ code: "int lsb = n & -n;", note: "Fenwick trick" }],
          gotchas: ["Two's complement -n flips and adds 1"]
        },
        {
          title: "XOR Swap",
          blueprintIds: ["bm-xor-swap"],
          rows: [{ code: "a ^= b; b ^= a; a ^= b;", note: "temp-free swap" }],
          gotchas: ["Never XOR-swap a variable with itself"]
        }
      ],
      blueprints: [
        {
          id: "bm-xor-acc",
          subtopicId: "bm-xor-tricks",
          tier: 1,
          pool: { ans: ["ans", "res", "xorr"], x: ["x", "num", "a[i]"] },
          givenTpl: "int {{ans}}, int {{x}}",
          promptTpl: "XOR {{x}} into accumulator {{ans}} in place (use ^=).",
          chunkTpls: ["{{ans}} ^= ", "{{x}};"]
        },
        {
          id: "bm-clear-lsb",
          subtopicId: "bm-xor-tricks",
          tier: 1,
          pool: { n: ["n", "x", "mask"] },
          givenTpl: "int {{n}}",
          promptTpl: "Clear the lowest set bit of {{n}} in place (use &= ({{n}} - 1)).",
          chunkTpls: ["{{n}} &= ", "({{n}} - 1);"]
        },
        {
          id: "bm-popcount-builtin",
          subtopicId: "bm-xor-tricks",
          tier: 1,
          pool: { cnt: ["cnt", "bits"], n: ["n", "mask", "x"] },
          givenTpl: "int {{n}} (>= 0)",
          promptTpl: "Declare int {{cnt}} equal to the number of 1-bits in {{n}} (use __builtin_popcount).",
          chunkTpls: ["int {{cnt}} = ", "__builtin_popcount({{n}});"]
        },
        {
          id: "bm-pow2-check",
          subtopicId: "bm-xor-tricks",
          tier: 2,
          pool: { n: ["n", "x", "num"] },
          givenTpl: "int {{n}}",
          promptTpl: "Return whether {{n}} is a positive power of two (use {{n}} > 0 && ({{n}} & ({{n}} - 1)) == 0).",
          chunkTpls: ["return {{n}} > 0 && ", "({{n}} & ({{n}} - 1)) == 0;"]
        },
        {
          id: "bm-single-num-loop",
          subtopicId: "bm-xor-tricks",
          tier: 2,
          pool: { ans: ["ans", "res"], a: ["nums", "a"] },
          givenTpl: "int {{ans}} (= 0), vector<int> {{a}}",
          promptTpl: "Loop int x over {{a}} XORing each x into {{ans}} (single line).",
          chunkTpls: ["for (int x : {{a}}) ", "{{ans}} ^= x;"]
        },
        {
          id: "bm-lowest-set-bit",
          subtopicId: "bm-xor-tricks",
          tier: 2,
          pool: { lsb: ["lsb", "lowBit"], n: ["n", "x", "mask"] },
          givenTpl: "int {{n}}",
          promptTpl: "Declare int {{lsb}} isolating the lowest set bit of {{n}} (use {{n}} & -{{n}}).",
          chunkTpls: ["int {{lsb}} = ", "{{n}} & -{{n}};"]
        },
        {
          id: "bm-kernighan-loop",
          subtopicId: "bm-xor-tricks",
          tier: 3,
          pool: { n: ["n", "x"], cnt: ["cnt", "bits"] },
          givenTpl: "int {{n}} (>= 0), int {{cnt}} (= 0)",
          promptTpl: "Count set bits using Brian Kernighan's loop: while {{n}} > 0, clear lowest set bit and increment {{cnt}}.",
          chunkTpls: ["while ({{n}} > 0) ", "{ {{n}} &= ({{n}} - 1); ", "{{cnt}}++; }"]
        },
        {
          id: "bm-missing-xor",
          subtopicId: "bm-xor-tricks",
          tier: 3,
          pool: { ans: ["ans", "res"], a: ["nums", "a"], n: ["n", "sz"] },
          givenTpl: "int {{ans}} (= n), vector<int> {{a}}, int {{n}}",
          promptTpl: "Loop int i from 0 to {{n}} - 1 XORing both i and {{a}}[i] into {{ans}} (use {{ans}} ^= i ^ {{a}}[i];).",
          chunkTpls: ["for (int i = 0; i < {{n}}; i++) ", "{{ans}} ^= i ^ {{a}}[i];"],
          chunkAltsTpls: [["for (int i = 0; i < {{n}}; ++i) "], null]
        },
        {
          id: "bm-xor-swap",
          subtopicId: "bm-xor-tricks",
          tier: 3,
          pool: [
            { key: "ab", a: "a", b: "b" },
            { key: "xy", a: "x", b: "y" }
          ],
          givenTpl: "int {{a}}, int {{b}} (distinct variables)",
          promptTpl: "Swap {{a}} and {{b}} in place using three XOR assignments (one line).",
          chunkTpls: ["{{a}} ^= {{b}}; ", "{{b}} ^= {{a}}; ", "{{a}} ^= {{b}};"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-bm-light-1",
        topicId: "07_bit_math",
        subtopicId: "bm-xor-tricks",
        isBoss: true,
        tier: 2,
        givenTpl: "vector<int> nums",
        promptTpl: "Single Number: declare int ans = 0, loop int x over nums doing ans ^= x, and return ans.",
        chunkTpls: [
          "int ans = 0;\n",
          "for (int x : nums) ans ^= x;\n",
          "return ans;"
        ]
      },
      {
        id: "boss-bm-light-2",
        topicId: "07_bit_math",
        subtopicId: "bm-xor-tricks",
        isBoss: true,
        tier: 2,
        givenTpl: "int n (>= 0)",
        promptTpl: "Count set bits: declare int cnt = 0; while n > 0 do n &= (n - 1); cnt++; return cnt.",
        chunkTpls: [
          "int cnt = 0;\n",
          "while (n > 0) { n &= (n - 1); cnt++; }\n",
          "return cnt;"
        ]
      },
      {
        id: "boss-bm-light-3",
        topicId: "07_bit_math",
        subtopicId: "bm-digits-rev",
        isBoss: true,
        tier: 2,
        givenTpl: "int n (> 0)",
        promptTpl: "Sum decimal digits: declare int sum = 0; while n > 0 add n % 10 to sum and divide n by 10; return sum.",
        chunkTpls: [
          "int sum = 0;\n",
          "while (n > 0) { sum += n % 10; n /= 10; }\n",
          "return sum;"
        ]
      },
      {
        id: "boss-bm-light-4",
        topicId: "07_bit_math",
        subtopicId: "bm-bit-masks",
        isBoss: true,
        tier: 2,
        givenTpl: "int mask, int k",
        promptTpl: "Set bit k in mask, toggle bit 0 in mask, then return whether bit k is set (use (mask >> k) & 1).",
        chunkTpls: [
          "mask |= (1 << k);\n",
          "mask ^= (1 << 0);\n",
          "return ((mask >> k) & 1) != 0;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-bm-hard-1",
        topicId: "07_bit_math",
        subtopicId: "bm-digits-rev",
        isBoss: true,
        tier: 3,
        givenTpl: "int x",
        promptTpl: "Reverse 32-bit signed integer x: declare int rev = 0; while x != 0 guard overflow (> INT_MAX / 10 or < INT_MIN / 10 -> return 0, safe for 32-bit x), push x % 10 onto rev, divide x /= 10; return rev.",
        chunkTpls: [
          "int rev = 0;\n",
          "while (x != 0) {\n",
          "  if (rev > INT_MAX / 10 || rev < INT_MIN / 10) return 0;\n",
          "  rev = rev * 10 + x % 10;\n",
          "  x /= 10;\n",
          "}\n",
          "return rev;"
        ]
      },
      {
        id: "boss-bm-hard-2",
        topicId: "07_bit_math",
        subtopicId: "bm-gcd-primes-mod",
        isBoss: true,
        tier: 3,
        givenTpl: "int n",
        promptTpl: "Trial-division primality check: return false if n <= 1, return true if n == 2; loop int d from 2 while d * d <= n returning false if n % d == 0; return true.",
        chunkTpls: [
          "if (n <= 1) return false;\n",
          "if (n == 2) return true;\n",
          "for (int d = 2; d * d <= n; d++)\n",
          "  if (n % d == 0) return false;\n",
          "return true;"
        ]
      },
      {
        id: "boss-bm-hard-3",
        topicId: "07_bit_math",
        subtopicId: "bm-gcd-primes-mod",
        isBoss: true,
        tier: 3,
        givenTpl: "int n (>= 2)",
        promptTpl: "Sieve of Eratosthenes: declare vector<bool> isPrime(n + 1, true), set [0] and [1] false, loop p while p * p <= n marking multiples from p * p false when isPrime[p].",
        chunkTpls: [
          "vector<bool> isPrime(n + 1, true);\n",
          "isPrime[0] = isPrime[1] = false;\n",
          "for (int p = 2; p * p <= n; p++) {\n",
          "  if (!isPrime[p]) continue;\n",
          "  for (int j = p * p; j <= n; j += p) isPrime[j] = false;\n",
          "}"
        ]
      },
      {
        id: "boss-bm-hard-4",
        topicId: "07_bit_math",
        subtopicId: "bm-gcd-primes-mod",
        isBoss: true,
        tier: 3,
        givenTpl: "int a, int b",
        promptTpl: "Write iterative Euclidean GCD: while b != 0 save int r = a % b, assign a = b, assign b = r; then return a.",
        chunkTpls: [
          "while (b != 0) {\n",
          "  int r = a % b;\n",
          "  a = b;\n",
          "  b = r;\n",
          "}\n",
          "return a;"
        ]
      }
    ]
  }
};
