// Topic 10: Linked Lists (Band 2 — Patterns & Structures)
// 4 subtopics x 9 blueprints (3 T1 / 3 T2 / 3 T3), 4 Light Bosses (2-3 lines), 4 Hard Bosses (5-7 lines)

export const TOPIC_10_LINKED_LIST = {
  id: "10_linked_list",
  codeId: "cpp-linked-list",
  title: "Linked Lists",
  shortTitle: "Linked Lists",
  band: 2,
  order: 10,
  subtopics: [
    {
      id: "ll-traversal-dummy",
      topicId: "10_linked_list",
      title: "Traversal & Dummy Head",
      flashcards: [
        {
          title: "Cursor & Advance",
          blueprintIds: ["ll-cur-init", "ll-advance"],
          rows: [
            { code: "ListNode* cur = head;", note: "start pointer" },
            { code: "cur = cur->next;", note: "step forward" }
          ],
          gotchas: ["Check cur != nullptr before reading cur->next"]
        },
        {
          title: "Walk Until Null",
          blueprintIds: ["ll-while-not-null", "ll-count-len"],
          rows: [{ code: "while (cur != nullptr) cur = cur->next;", note: "O(n) scan" }],
          gotchas: ["Always use nullptr, never NULL"]
        },
        {
          title: "Stack Dummy Head",
          blueprintIds: ["ll-dummy-setup", "ll-dummy-empty", "ll-ret-dummy-next"],
          rows: [
            { code: "ListNode dummy(0, head); ListNode* cur = &dummy;", note: "stack dummy" },
            { code: "return dummy.next;", note: "real head" }
          ],
          gotchas: ["Avoids leaks and head-deletion edge cases"]
        },
        {
          title: "Empty / Single Guard",
          blueprintIds: ["ll-guard-empty"],
          rows: [{ code: "if (!head || !head->next) return head;", note: "early exit" }],
          gotchas: ["Check !head before !head->next"]
        },
        {
          title: "Stop at Tail",
          blueprintIds: ["ll-find-tail"],
          rows: [{ code: "while (cur->next != nullptr) cur = cur->next;", note: "stop on last" }],
          gotchas: ["Guard cur != nullptr before calling this loop"]
        }
      ],
      blueprints: [
        {
          id: "ll-cur-init",
          subtopicId: "ll-traversal-dummy",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "Declare ListNode* {{cur}} initialized to {{head}}.",
          chunkTpls: ["ListNode* {{cur}} = ", "{{head}};"]
        },
        {
          id: "ll-advance",
          subtopicId: "ll-traversal-dummy",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} (non-null)",
          promptTpl: "Advance pointer {{cur}} one node forward (use ->next).",
          chunkTpls: ["{{cur}} = ", "{{cur}}->next;"]
        },
        {
          id: "ll-while-not-null",
          subtopicId: "ll-traversal-dummy",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}}",
          promptTpl: "Write the while header iterating while {{cur}} is not null (use nullptr).",
          chunkTpls: ["while ({{cur}} != nullptr)"],
          chunkAltsTpls: [["while ({{cur}})"]]
        },
        {
          id: "ll-dummy-setup",
          subtopicId: "ll-traversal-dummy",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "Declare stack-allocated ListNode {{dummy}}(0, {{head}}); and ListNode* {{cur}} = &{{dummy}}; on one line.",
          chunkTpls: ["ListNode {{dummy}}(0, {{head}}); ", "ListNode* {{cur}} = &{{dummy}};"]
        },
        {
          id: "ll-dummy-empty",
          subtopicId: "ll-traversal-dummy",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "",
          promptTpl: "Declare stack-allocated ListNode {{dummy}}(0); and ListNode* tail = &{{dummy}}; on one line.",
          chunkTpls: ["ListNode {{dummy}}(0); ", "ListNode* tail = &{{dummy}};"]
        },
        {
          id: "ll-guard-empty",
          subtopicId: "ll-traversal-dummy",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "Return {{head}} early if {{head}} == nullptr or {{head}}->next == nullptr.",
          chunkTpls: ["if ({{head}} == nullptr || ", "{{head}}->next == nullptr) ", "return {{head}};"]
        },
        {
          id: "ll-ret-dummy-next",
          subtopicId: "ll-traversal-dummy",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode {{dummy}}",
          promptTpl: "Return the real head node stored after stack dummy node {{dummy}} (use {{dummy}}.next).",
          chunkTpls: ["return ", "{{dummy}}.next;"]
        },
        {
          id: "ll-count-len",
          subtopicId: "ll-traversal-dummy",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}}, int len (= 0)",
          promptTpl: "Write the while loop counting nodes while {{cur}} != nullptr: increment len and advance {{cur}} = {{cur}}->next.",
          chunkTpls: ["while ({{cur}} != nullptr) ", "{ len++; ", "{{cur}} = {{cur}}->next; }"],
          chunkAltsTpls: [["while ({{cur}}) "], null, null]
        },
        {
          id: "ll-find-tail",
          subtopicId: "ll-traversal-dummy",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} (non-null)",
          promptTpl: "Advance {{cur}} until it stops at the last node (while {{cur}}->next != nullptr).",
          chunkTpls: ["while ({{cur}}->next != nullptr) ", "{{cur}} = {{cur}}->next;"]
        }
      ]
    },
    {
      id: "ll-fast-slow",
      topicId: "10_linked_list",
      title: "Fast & Slow Pointers",
      flashcards: [
        {
          title: "Init Slow & Fast",
          blueprintIds: ["llfs-init", "llfs-first-mid-while"],
          rows: [{ code: "ListNode* slow = head, *fast = head;", note: "start at head" }],
          gotchas: ["Start fast = head->next for even-length first middle"]
        },
        {
          title: "Null-Safe Guard",
          blueprintIds: ["llfs-while", "llfs-no-cycle-ret"],
          rows: [{ code: "while (fast != nullptr && fast->next != nullptr)", note: "check fast first" }],
          gotchas: ["Prevents null dereference on odd/empty lists"]
        },
        {
          title: "Step 1× vs 2×",
          blueprintIds: ["llfs-step", "llfs-cycle-hit", "llfs-cycle-break"],
          rows: [{ code: "slow = slow->next; fast = fast->next->next;", note: "tortoise & hare" }],
          gotchas: ["If slow == fast, the list has a cycle"]
        },
        {
          title: "Find Cycle Entry",
          blueprintIds: ["llfs-entry-loop"],
          rows: [
            { code: "slow = head;", note: "reset to head" },
            { code: "while (slow != fast) { slow = slow->next; fast = fast->next; }", note: "both 1×" }
          ],
          gotchas: ["Meeting point is guaranteed to be cycle entry"]
        },
        {
          title: "Lead by n Steps",
          blueprintIds: ["llfs-nth-lead"],
          rows: [{ code: "for (int i = 0; i < n; i++) fast = fast->next;", note: "fixed gap" }],
          gotchas: ["Keeps slow exactly n nodes behind fast"]
        }
      ],
      blueprints: [
        {
          id: "llfs-init",
          subtopicId: "ll-fast-slow",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "Declare ListNode* {{slow}} = {{head}} and *{{fast}} = {{head}} on one declaration line.",
          chunkTpls: ["ListNode* {{slow}} = {{head}}, ", "*{{fast}} = {{head}};"]
        },
        {
          id: "llfs-while",
          subtopicId: "ll-fast-slow",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{fast}}",
          promptTpl: "Write the Floyd while header checking {{fast}} != nullptr && {{fast}}->next != nullptr.",
          chunkTpls: ["while ({{fast}} != nullptr && ", "{{fast}}->next != nullptr)"],
          chunkAltsTpls: [["while ({{fast}} && "], ["{{fast}}->next)"]]
        },
        {
          id: "llfs-step",
          subtopicId: "ll-fast-slow",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{slow}}, ListNode* {{fast}} (safe to advance)",
          promptTpl: "Advance {{slow}} by 1 step and {{fast}} by 2 steps on one line (use ->next).",
          chunkTpls: ["{{slow}} = {{slow}}->next; ", "{{fast}} = {{fast}}->next->next;"]
        },
        {
          id: "llfs-cycle-hit",
          subtopicId: "ll-fast-slow",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{slow}}, ListNode* {{fast}} ({{fast}} and {{fast}}->next non-null)",
          promptTpl: "Return true if {{slow}} and {{fast}} meet at the same node (single line).",
          chunkTpls: ["if ({{slow}} == {{fast}}) ", "return true;"]
        },
        {
          id: "llfs-cycle-break",
          subtopicId: "ll-fast-slow",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{slow}}, ListNode* {{fast}} ({{fast}} and {{fast}}->next non-null)",
          promptTpl: "Advance {{slow}} by 1 and {{fast}} by 2, then break if {{slow}} == {{fast}} (one line).",
          chunkTpls: ["{{slow}} = {{slow}}->next; {{fast}} = {{fast}}->next->next; ", "if ({{slow}} == {{fast}}) break;"]
        },
        {
          id: "llfs-first-mid-while",
          subtopicId: "ll-fast-slow",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "For first middle (even length), declare ListNode* {{slow}} = {{head}}, *{{fast}} = {{head}}->next; on one line.",
          chunkTpls: ["ListNode* {{slow}} = {{head}}, ", "*{{fast}} = {{head}}->next;"]
        },
        {
          id: "llfs-no-cycle-ret",
          subtopicId: "ll-fast-slow",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{fast}}",
          promptTpl: "Return nullptr if Floyd stopped without a cycle ({{fast}} == nullptr || {{fast}}->next == nullptr).",
          chunkTpls: ["if ({{fast}} == nullptr || ", "{{fast}}->next == nullptr) ", "return nullptr;"]
        },
        {
          id: "llfs-entry-loop",
          subtopicId: "ll-fast-slow",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}, ListNode* {{slow}}, ListNode* {{fast}}",
          promptTpl: "Reset {{slow}} = {{head}}, then advance both {{slow}} and {{fast}} by 1 step while {{slow}} != {{fast}}.",
          chunkTpls: ["{{slow}} = {{head}}; ", "while ({{slow}} != {{fast}}) ", "{ {{slow}} = {{slow}}->next; {{fast}} = {{fast}}->next; }"]
        },
        {
          id: "llfs-nth-lead",
          subtopicId: "ll-fast-slow",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{fast}}, int n",
          promptTpl: "Advance {{fast}} forward n steps in a for loop with int i from 0 to n - 1 (single line).",
          chunkTpls: ["for (int i = 0; i < n; i++) ", "{{fast}} = {{fast}}->next;"]
        }
      ]
    },
    {
      id: "ll-reversal",
      topicId: "10_linked_list",
      title: "In-Place Reversal",
      flashcards: [
        {
          title: "Init prev & cur",
          blueprintIds: ["llrev-init", "llrev-ret-prev"],
          rows: [
            { code: "ListNode* prev = nullptr, *cur = head;", note: "start state" },
            { code: "return prev;", note: "new head" }
          ],
          gotchas: ["When cur hits nullptr, prev is the new head"]
        },
        {
          title: "Save & Flip Link",
          blueprintIds: ["llrev-save-nxt", "llrev-rewire", "llrev-save-and-flip"],
          rows: [{ code: "ListNode* nxt = cur->next; cur->next = prev;", note: "save nxt first" }],
          gotchas: ["Save nxt BEFORE overwriting cur->next"]
        },
        {
          title: "Advance Pointers",
          blueprintIds: ["llrev-advance", "llrev-4step"],
          rows: [{ code: "prev = cur; cur = nxt;", note: "step forward" }],
          gotchas: ["Move prev BEFORE overwriting cur"]
        },
        {
          title: "Reverse k Nodes",
          blueprintIds: ["llrev-while-k"],
          rows: [{ code: "while (cur != nullptr && k-- > 0)", note: "capped loop" }],
          gotchas: ["Check cur != nullptr first to avoid null deref"]
        },
        {
          title: "Recursive Link Flip",
          blueprintIds: ["llrev-rec-flip"],
          rows: [{ code: "head->next->next = head; head->next = nullptr;", note: "post-order" }],
          gotchas: ["Set head->next = nullptr to break the 2-cycle"]
        }
      ],
      blueprints: [
        {
          id: "llrev-init",
          subtopicId: "ll-reversal",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}}",
          promptTpl: "Declare ListNode* {{prev}} = nullptr and *{{cur}} = {{head}} on one line (use nullptr).",
          chunkTpls: ["ListNode* {{prev}} = nullptr, ", "*{{cur}} = {{head}};"]
        },
        {
          id: "llrev-save-nxt",
          subtopicId: "ll-reversal",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} (non-null)",
          promptTpl: "Save the next node into ListNode* {{nxt}} before rewiring {{cur}}->next.",
          chunkTpls: ["ListNode* {{nxt}} = ", "{{cur}}->next;"]
        },
        {
          id: "llrev-rewire",
          subtopicId: "ll-reversal",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}}, ListNode* {{prev}}",
          promptTpl: "Point {{cur}}->next backwards to {{prev}}.",
          chunkTpls: ["{{cur}}->next = ", "{{prev}};"]
        },
        {
          id: "llrev-advance",
          subtopicId: "ll-reversal",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{prev}}, ListNode* {{cur}}, ListNode* {{nxt}}",
          promptTpl: "Shift pointers forward: assign {{prev}} = {{cur}} and {{cur}} = {{nxt}} on one line.",
          chunkTpls: ["{{prev}} = {{cur}}; ", "{{cur}} = {{nxt}};"]
        },
        {
          id: "llrev-ret-prev",
          subtopicId: "ll-reversal",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{prev}}",
          promptTpl: "Return the new head pointer after reversing the list.",
          chunkTpls: ["return ", "{{prev}};"]
        },
        {
          id: "llrev-save-and-flip",
          subtopicId: "ll-reversal",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}}, ListNode* {{prev}}",
          promptTpl: "Save ListNode* {{nxt}} = {{cur}}->next and flip {{cur}}->next = {{prev}} on one line.",
          chunkTpls: ["ListNode* {{nxt}} = {{cur}}->next; ", "{{cur}}->next = {{prev}};"]
        },
        {
          id: "llrev-4step",
          subtopicId: "ll-reversal",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{prev}}, ListNode* {{cur}}",
          promptTpl: "Write the 4-statement reversal body: save {{nxt}}, set {{cur}}->next = {{prev}}, move {{prev}} = {{cur}}, move {{cur}} = {{nxt}}.",
          chunkTpls: [
            "ListNode* {{nxt}} = {{cur}}->next; ",
            "{{cur}}->next = {{prev}}; ",
            "{{prev}} = {{cur}}; {{cur}} = {{nxt}};"
          ]
        },
        {
          id: "llrev-while-k",
          subtopicId: "ll-reversal",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}}, int k",
          promptTpl: "Write the while header reversing at most k nodes while {{cur}} != nullptr && k-- > 0.",
          chunkTpls: ["while ({{cur}} != nullptr && ", "k-- > 0)"]
        },
        {
          id: "llrev-rec-flip",
          subtopicId: "ll-reversal",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{head}} (with {{head}}->next non-null)",
          promptTpl: "Write the recursive reversal link flip: point {{head}}->next->next to {{head}}, then set {{head}}->next = nullptr.",
          chunkTpls: ["{{head}}->next->next = {{head}}; ", "{{head}}->next = nullptr;"]
        }
      ]
    },
    {
      id: "ll-merge-delete",
      topicId: "10_linked_list",
      title: "Merge Step & Node Deletion",
      flashcards: [
        {
          title: "Delete Next Node",
          blueprintIds: ["llmd-bypass", "llmd-del-match", "llmd-dedup-sorted"],
          rows: [{ code: "cur->next = cur->next->next;", note: "bypass node" }],
          gotchas: ["Use a dummy head so head matches middle nodes"]
        },
        {
          title: "Delete Given Node",
          blueprintIds: ["llmd-del-given-node"],
          rows: [{ code: "node->val = node->next->val; node->next = node->next->next;", note: "no prev ptr" }],
          gotchas: ["Only works when node is not the tail"]
        },
        {
          title: "Merge Loop Header",
          blueprintIds: ["llmd-merge-while"],
          rows: [{ code: "while (a != nullptr && b != nullptr)", note: "both active" }],
          gotchas: ["Attach remaining non-null list after loop"]
        },
        {
          title: "Merge Splice Step",
          blueprintIds: ["llmd-pick-l1", "llmd-merge-step"],
          rows: [{ code: "if (a->val <= b->val) { tail->next = a; a = a->next; }", note: "take smaller" }],
          gotchas: ["Advance tail = tail->next after splicing"]
        },
        {
          title: "Attach Remaining Tail",
          blueprintIds: ["llmd-attach-tail", "llmd-ternary-tail"],
          rows: [{ code: "tail->next = a ? a : b;", note: "attach non-null" }],
          gotchas: ["O(1) tail attach — no loop needed"]
        }
      ],
      blueprints: [
        {
          id: "llmd-bypass",
          subtopicId: "ll-merge-delete",
          tier: 1,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} ({{cur}}->next non-null)",
          promptTpl: "Delete the node immediately after {{cur}} by bypassing it (use {{cur}}->next = {{cur}}->next->next;).",
          chunkTpls: ["{{cur}}->next = ", "{{cur}}->next->next;"]
        },
        {
          id: "llmd-attach-tail",
          subtopicId: "ll-merge-delete",
          tier: 1,
          pool: { tail: ["tail", "cur"], list: ["l1", "l2"] },
          givenTpl: "ListNode* {{tail}}, ListNode* {{list}}",
          promptTpl: "Attach remaining list {{list}} to the end of {{tail}}->next.",
          chunkTpls: ["{{tail}}->next = ", "{{list}};"]
        },
        {
          id: "llmd-ternary-tail",
          subtopicId: "ll-merge-delete",
          tier: 1,
          pool: { tail: ["tail", "cur"], a: ["l1", "a"], b: ["l2", "b"] },
          givenTpl: "ListNode* {{tail}}, ListNode* {{a}}, ListNode* {{b}}",
          promptTpl: "Attach whichever of {{a}} or {{b}} is non-null to {{tail}}->next (use ternary {{a}} ? {{a}} : {{b}}).",
          chunkTpls: ["{{tail}}->next = {{a}} ? ", "{{a}} : {{b}};"]
        },
        {
          id: "llmd-merge-while",
          subtopicId: "ll-merge-delete",
          tier: 2,
          pool: { a: ["l1", "a"], b: ["l2", "b"] },
          givenTpl: "ListNode* {{a}}, ListNode* {{b}}",
          promptTpl: "Write the merge while header continuing while {{a}} != nullptr && {{b}} != nullptr.",
          chunkTpls: ["while ({{a}} != nullptr && ", "{{b}} != nullptr)"]
        },
        {
          id: "llmd-pick-l1",
          subtopicId: "ll-merge-delete",
          tier: 2,
          pool: { tail: ["tail", "cur"], a: ["l1", "a"], b: ["l2", "b"] },
          givenTpl: "ListNode* {{tail}}, ListNode* {{a}}, ListNode* {{b}}",
          promptTpl: "If {{a}}->val <= {{b}}->val, set {{tail}}->next = {{a}} and advance {{a}} = {{a}}->next inside braces.",
          chunkTpls: ["if ({{a}}->val <= {{b}}->val) ", "{ {{tail}}->next = {{a}}; {{a}} = {{a}}->next; }"]
        },
        {
          id: "llmd-del-match",
          subtopicId: "ll-merge-delete",
          tier: 2,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} ({{cur}} and {{cur}}->next non-null), int {{val}}",
          promptTpl: "If {{cur}}->next->val == {{val}}, bypass it; else advance {{cur}} = {{cur}}->next (one line).",
          chunkTpls: [
            "if ({{cur}}->next->val == {{val}}) {{cur}}->next = {{cur}}->next->next; ",
            "else {{cur}} = {{cur}}->next;"
          ]
        },
        {
          id: "llmd-merge-step",
          subtopicId: "ll-merge-delete",
          tier: 3,
          pool: { tail: ["tail", "cur"], a: ["l1", "a"], b: ["l2", "b"] },
          givenTpl: "ListNode* {{tail}}, ListNode* {{a}}, ListNode* {{b}}",
          promptTpl: "Write one merge step: attach smaller of {{a}} or {{b}} (use <=), advance that list, then advance {{tail}} = {{tail}}->next.",
          chunkTpls: [
            "if ({{a}}->val <= {{b}}->val) { {{tail}}->next = {{a}}; {{a}} = {{a}}->next; } ",
            "else { {{tail}}->next = {{b}}; {{b}} = {{b}}->next; } ",
            "{{tail}} = {{tail}}->next;"
          ]
        },
        {
          id: "llmd-dedup-sorted",
          subtopicId: "ll-merge-delete",
          tier: 3,
          bundlePool: "LL_BUNDLES",
          givenTpl: "ListNode* {{cur}} ({{cur}} and {{cur}}->next non-null)",
          promptTpl: "Remove adjacent duplicates in sorted list: if {{cur}}->val == {{cur}}->next->val bypass {{cur}}->next, else advance {{cur}}.",
          chunkTpls: [
            "if ({{cur}}->val == {{cur}}->next->val) ",
            "{{cur}}->next = {{cur}}->next->next; ",
            "else {{cur}} = {{cur}}->next;"
          ]
        },
        {
          id: "llmd-del-given-node",
          subtopicId: "ll-merge-delete",
          tier: 3,
          pool: { node: ["node", "cur"] },
          givenTpl: "ListNode* {{node}} ({{node}} and {{node}}->next non-null, delete without head)",
          promptTpl: "Copy {{node}}->next->val into {{node}}->val, then bypass {{node}}->next (on one line).",
          chunkTpls: ["{{node}}->val = {{node}}->next->val; ", "{{node}}->next = {{node}}->next->next;"]
        }
      ]
    }
  ],
  bossTasks: {
    light: [
      {
        id: "boss-ll-light-1",
        topicId: "10_linked_list",
        subtopicId: "ll-fast-slow",
        isBoss: true,
        tier: 2,
        givenTpl: "ListNode* head",
        promptTpl: "Find middle node: init slow = head, fast = head; while fast != nullptr && fast->next != nullptr advance slow by 1 and fast by 2; return slow.",
        chunkTpls: [
          "ListNode* slow = head, *fast = head;\n",
          "while (fast != nullptr && fast->next != nullptr) { slow = slow->next; fast = fast->next->next; }\n",
          "return slow;"
        ]
      },
      {
        id: "boss-ll-light-2",
        topicId: "10_linked_list",
        subtopicId: "ll-traversal-dummy",
        isBoss: true,
        tier: 2,
        givenTpl: "ListNode* head",
        promptTpl: "Count nodes: init int len = 0 and ListNode* cur = head; while cur != nullptr increment len and move cur = cur->next; return len.",
        chunkTpls: [
          "int len = 0; ListNode* cur = head;\n",
          "while (cur != nullptr) { len++; cur = cur->next; }\n",
          "return len;"
        ]
      },
      {
        id: "boss-ll-light-3",
        topicId: "10_linked_list",
        subtopicId: "ll-merge-delete",
        isBoss: true,
        tier: 2,
        givenTpl: "ListNode* head (sorted)",
        promptTpl: "Delete duplicates in sorted list: init cur = head; while cur != nullptr && cur->next != nullptr bypass match or advance cur; return head.",
        chunkTpls: [
          "ListNode* cur = head;\n",
          "while (cur != nullptr && cur->next != nullptr) {\n",
          "  if (cur->val == cur->next->val) cur->next = cur->next->next; else cur = cur->next; } return head;"
        ]
      },
      {
        id: "boss-ll-light-4",
        topicId: "10_linked_list",
        subtopicId: "ll-reversal",
        isBoss: true,
        tier: 2,
        givenTpl: "ListNode* prev, ListNode* cur (non-null)",
        promptTpl: "Write one full 4-step reversal iteration: save ListNode* nxt, flip cur->next = prev, shift prev = cur and cur = nxt.",
        chunkTpls: [
          "ListNode* nxt = cur->next;\n",
          "cur->next = prev;\n",
          "prev = cur; cur = nxt;"
        ]
      }
    ],
    hard: [
      {
        id: "boss-ll-hard-1",
        topicId: "10_linked_list",
        subtopicId: "ll-reversal",
        isBoss: true,
        tier: 3,
        givenTpl: "ListNode* head",
        promptTpl: "Reverse linked list in place: init prev = nullptr, cur = head; while cur != nullptr save nxt, flip cur->next = prev, shift prev/cur; return prev.",
        chunkTpls: [
          "ListNode* prev = nullptr, *cur = head;\n",
          "while (cur != nullptr) {\n",
          "  ListNode* nxt = cur->next;\n",
          "  cur->next = prev;\n",
          "  prev = cur; cur = nxt;\n",
          "}\n",
          "return prev;"
        ]
      },
      {
        id: "boss-ll-hard-2",
        topicId: "10_linked_list",
        subtopicId: "ll-fast-slow",
        isBoss: true,
        tier: 3,
        givenTpl: "ListNode* head",
        promptTpl: "Detect Cycle (Floyd): init slow = head, fast = head; while fast != nullptr && fast->next != nullptr advance slow by 1, fast by 2, return true if slow == fast; return false.",
        chunkTpls: [
          "ListNode* slow = head, *fast = head;\n",
          "while (fast != nullptr && fast->next != nullptr) {\n",
          "  slow = slow->next;\n",
          "  fast = fast->next->next;\n",
          "  if (slow == fast) return true;\n",
          "}\n",
          "return false;"
        ]
      },
      {
        id: "boss-ll-hard-3",
        topicId: "10_linked_list",
        subtopicId: "ll-merge-delete",
        isBoss: true,
        tier: 3,
        givenTpl: "ListNode* l1, ListNode* l2",
        promptTpl: "Merge two sorted lists: stack dummy(0) and tail = &dummy; while both non-null attach smaller (use <=) and advance tail; attach remaining via ternary; return dummy.next.",
        chunkTpls: [
          "ListNode dummy(0); ListNode* tail = &dummy;\n",
          "while (l1 != nullptr && l2 != nullptr) {\n",
          "  if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }\n",
          "  else { tail->next = l2; l2 = l2->next; }\n",
          "  tail = tail->next;\n",
          "}\n",
          "tail->next = l1 ? l1 : l2; return dummy.next;"
        ]
      },
      {
        id: "boss-ll-hard-4",
        topicId: "10_linked_list",
        subtopicId: "ll-merge-delete",
        isBoss: true,
        tier: 3,
        givenTpl: "ListNode* head, int n (1-indexed from end, valid)",
        promptTpl: "Remove nth node from end: stack dummy(0, head), slow = &dummy, fast = &dummy; advance fast n steps; while fast->next != nullptr advance both; bypass slow->next; return dummy.next.",
        chunkTpls: [
          "ListNode dummy(0, head);\n",
          "ListNode* slow = &dummy, *fast = &dummy;\n",
          "for (int i = 0; i < n; i++) fast = fast->next;\n",
          "while (fast->next != nullptr) { slow = slow->next; fast = fast->next; }\n",
          "slow->next = slow->next->next;\n",
          "return dummy.next;"
        ]
      }
    ]
  }
};
