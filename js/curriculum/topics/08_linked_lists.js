// Topic 8: Linked Lists (Band 3 — Pointers & Recursive Thinking)
// 5 subtopics, 20 blueprints, 4 boss tasks

export const TOPIC_08_LINKED_LISTS = {
  id: "08_linked_lists",
  codeId: "cpp-linked-lists",
  title: "Linked Lists",
  shortTitle: "Linked Lists",
  band: 3,
  order: 8,
  subtopics: [
    {
      id: "ll-basics",
      topicId: "08_linked_lists",
      title: "Dummy Head, Allocation & Safe Traversal",
      flashcard: {
        syntax: "ListNode dummy(0, head); | while (cur != nullptr) cur = cur->next;",
        gotcha: "Stack-allocated ListNode dummy(0, head); avoids leaking a heap dummy node and eliminates special cases when head itself is deleted or replaced. Always use nullptr.",
        useCase: "Inserting/deleting at head, Remove Nth Node from End, Merge Two Lists, Add Two Numbers."
      },
      blueprints: [
        {
          id: "ll-dummy-stack",
          subtopicId: "ll-basics",
          tier: 1,
          pool: { d: ["dummy", "sent"], h: ["head", "l1", "list"] },
          promptTpl: "Create a stack-allocated ListNode {{d}} with value 0 pointing to {{h}}, and set tail pointer cur to its address.",
          chunkTpls: ["ListNode {{d}}(0, {{h}}); ", "ListNode* cur = &{{d}};"]
        },
        {
          id: "ll-new-node",
          subtopicId: "ll-basics",
          tier: 1,
          pool: { ptr: ["node", "nxt", "cur"], val: ["x", "val", "sum % 10"] },
          promptTpl: "Allocate a new ListNode on the heap with value {{val}} and store it in pointer {{ptr}}.",
          chunkTpls: ["ListNode* {{ptr}} = ", "new ListNode({{val}});"]
        },
        {
          id: "ll-delete-next",
          subtopicId: "ll-basics",
          tier: 2,
          pool: { cur: ["cur", "prev"], del: ["tmp", "del"] },
          promptTpl: "Unlink and delete {{cur}}->next safely without losing the rest of the list (using pointer {{del}}).",
          chunkTpls: ["ListNode* {{del}} = {{cur}}->next; ", "{{cur}}->next = {{del}}->next; ", "delete {{del}};"]
        },
        {
          id: "ll-insert-after",
          subtopicId: "ll-basics",
          tier: 3,
          pool: { cur: ["cur", "prev"], node: ["node", "ins"] },
          promptTpl: "Insert pre-allocated ListNode {{node}} immediately after {{cur}} without breaking the chain.",
          chunkTpls: ["{{node}}->next = {{cur}}->next; ", "{{cur}}->next = {{node}};"]
        }
      ]
    },
    {
      id: "ll-fast-slow",
      topicId: "08_linked_lists",
      title: "Fast & Slow Pointers — Middle, Cycles & Nth From End",
      flashcard: {
        syntax: "while (fast != nullptr && fast->next != nullptr) { slow = slow->next; fast = fast->next->next; }",
        gotcha: "Check fast BEFORE fast->next to avoid null dereference! For Cycle Start (Floyd II), once slow == fast, reset slow = head and advance both by 1 step until they meet.",
        useCase: "Middle of LL, Detect Cycle I & II, Delete Middle Node, Remove Nth Node From End."
      },
      blueprints: [
        {
          id: "ll-fs-while",
          subtopicId: "ll-fast-slow",
          tier: 1,
          pool: [
            { key: "fs",   f: "fast", s: "slow" },
            { key: "rl",   f: "r",    s: "l" },
            { key: "p1p2", f: "p2",   s: "p1" }
          ],
          promptTpl: "Write the safe Tortoise-and-Hare while-header checking {{f}} can advance 2 steps.",
          chunkTpls: ["while ({{f}} != nullptr && ", "{{f}}->next != nullptr)"]
        },
        {
          id: "ll-fs-step",
          subtopicId: "ll-fast-slow",
          tier: 1,
          pool: [
            { key: "sf",   s: "slow", f: "fast" },
            { key: "th",   s: "t",    f: "h" },
            { key: "p1p2", s: "p1",   f: "p2" }
          ],
          promptTpl: "Advance {{s}} by 1 node and {{f}} by 2 nodes in one line.",
          chunkTpls: ["{{s}} = {{s}}->next; ", "{{f}} = {{f}}->next->next;"]
        },
        {
          id: "ll-cycle-entry",
          subtopicId: "ll-fast-slow",
          tier: 2,
          pool: [
            { key: "sf",   s: "slow", f: "fast" },
            { key: "p1p2", s: "p1",   f: "p2" }
          ],
          promptTpl: "After Floyd's pointers meet inside a cycle, reset {{s}} to head and walk both 1 step at a time until they meet at the cycle entry.",
          chunkTpls: ["{{s}} = head; ", "while ({{s}} != {{f}}) ", "{ {{s}} = {{s}}->next; {{f}} = {{f}}->next; }"]
        },
        {
          id: "ll-nth-gap",
          subtopicId: "ll-fast-slow",
          tier: 3,
          pool: [
            { key: "fs",   f: "fast", s: "slow" },
            { key: "p1p2", f: "p1",   s: "p2" }
          ],
          promptTpl: "With {{f}} already n + 1 steps ahead of {{s}} (starting at dummy), advance both until {{f}} reaches nullptr.",
          chunkTpls: ["while ({{f}} != nullptr) ", "{ {{s}} = {{s}}->next; ", "{{f}} = {{f}}->next; }"]
        }
      ]
    },
    {
      id: "ll-reverse",
      topicId: "08_linked_lists",
      title: "In-Place Reversal & Recursive Reversal",
      flashcard: {
        syntax: "ListNode* nxt = cur->next; cur->next = prev; prev = cur; cur = nxt;",
        gotcha: "Save cur->next BEFORE overwriting it! Recursive reversal: head->next->next = head; head->next = nullptr; (base case: !head || !head->next).",
        useCase: "Reverse Linked List (Iterative & Recursive), Palindrome LL (reverse second half), Reverse Nodes in K-Group."
      },
      blueprints: [
        {
          id: "ll-rev-init",
          subtopicId: "ll-reverse",
          tier: 1,
          pool: [
            { key: "prev_cur_h", p: "prev", c: "cur",  h: "head" },
            { key: "prv_curr_h", p: "prv",  c: "curr", h: "head" },
            { key: "prev_cur_s", p: "prev", c: "cur",  h: "slow" }
          ],
          promptTpl: "Initialize iterative reversal pointers {{p}} (to nullptr) and {{c}} (to {{h}}).",
          chunkTpls: ["ListNode* {{p}} = nullptr, ", "*{{c}} = {{h}};"]
        },
        {
          id: "ll-rev-dance",
          subtopicId: "ll-reverse",
          tier: 1,
          pool: [
            { key: "pcn",  p: "prev", c: "cur",  n: "nxt" },
            { key: "pcnn", p: "prev", c: "cur",  n: "nextNode" },
            { key: "pcrn", p: "prv",  c: "curr", n: "nxt" }
          ],
          promptTpl: "Write the 4-statement pointer reversal step using {{n}}, {{c}}, and {{p}}.",
          chunkTpls: [
            "ListNode* {{n}} = {{c}}->next; ",
            "{{c}}->next = {{p}}; ",
            "{{p}} = {{c}}; ",
            "{{c}} = {{n}};"
          ]
        },
        {
          id: "ll-rev-rec-base",
          subtopicId: "ll-reverse",
          tier: 2,
          pool: { h: ["head", "node"] },
          promptTpl: "Write the base case for recursive linked list reversal on {{h}} (0 or 1 nodes).",
          chunkTpls: ["if ({{h}} == nullptr || ", "{{h}}->next == nullptr) ", "return {{h}};"]
        },
        {
          id: "ll-rev-rec-rewire",
          subtopicId: "ll-reverse",
          tier: 3,
          pool: { h: ["head", "node"] },
          promptTpl: "After recursively reversing {{h}}->next, point the next node back to {{h}} and terminate {{h}}->next.",
          chunkTpls: ["{{h}}->next->next = {{h}}; ", "{{h}}->next = nullptr;"]
        }
      ]
    },
    {
      id: "ll-rewire-math",
      topicId: "08_linked_lists",
      title: "Merge, Odd-Even, Intersection & Add Two Numbers",
      flashcard: {
        syntax: "a = (a == nullptr) ? headB : a->next; | tail->next = (l1 != nullptr) ? l1 : l2;",
        gotcha: "Y-Intersection trick: switching each pointer to the other head when it hits nullptr equalizes lengths in O(m + n) time and O(1) space (even if no intersection, both hit nullptr together!).",
        useCase: "Merge Two Sorted Lists, Sort LL (Merge Sort), Segregate Odd/Even Nodes, Intersection of Y LL, Add Two Numbers, Rotate LL."
      },
      blueprints: [
        {
          id: "ll-merge-tail",
          subtopicId: "ll-rewire-math",
          tier: 1,
          pool: [
            { key: "tail_l12", t: "tail", a: "l1", b: "l2" },
            { key: "cur_l12",  t: "cur",  a: "l1", b: "l2" },
            { key: "tail_ab",  t: "tail", a: "a",  b: "b" },
            { key: "cur_ab",   t: "cur",  a: "a",  b: "b" }
          ],
          promptTpl: "After the merge while-loop finishes, attach whichever of {{a}} or {{b}} still has remaining nodes to {{t}}->next.",
          chunkTpls: ["{{t}}->next = ", "({{a}} != nullptr) ? ", "{{a}} : {{b}};"]
        },
        {
          id: "ll-y-intersect",
          subtopicId: "ll-rewire-math",
          tier: 2,
          pool: [
            { key: "ab_hAB",   a: "a",  b: "b",  hA: "headA", hB: "headB" },
            { key: "p12_h12",  a: "p1", b: "p2", hA: "h1",    hB: "h2" },
            { key: "ab_h12",   a: "a",  b: "b",  hA: "h1",    hB: "h2" }
          ],
          promptTpl: "Write the Y-Intersection loop body advancing {{a}} and {{b}}, switching each to the opposite head upon hitting nullptr.",
          chunkTpls: [
            "{{a}} = ({{a}} == nullptr) ? {{hB}} : {{a}}->next; ",
            "{{b}} = ({{b}} == nullptr) ? {{hA}} : {{b}}->next;"
          ]
        },
        {
          id: "ll-odd-even-step",
          subtopicId: "ll-rewire-math",
          tier: 2,
          pool: [
            { key: "oddeven", o: "odd", e: "even" },
            { key: "oe",      o: "o",   e: "e" }
          ],
          promptTpl: "Inside Odd-Even LL (while {{e}} && {{e}}->next), rewire {{o}}->next and advance {{o}}.",
          chunkTpls: ["{{o}}->next = {{e}}->next; ", "{{o}} = {{o}}->next;"]
        },
        {
          id: "ll-add-carry-while",
          subtopicId: "ll-rewire-math",
          tier: 3,
          pool: [
            { key: "l12_carry", a: "l1", b: "l2", c: "carry" },
            { key: "pq_carry",  a: "p",  b: "q",  c: "carry" },
            { key: "l12_rem",   a: "l1", b: "l2", c: "rem" }
          ],
          promptTpl: "Write the Add Two Numbers while-header continuing while {{a}}, {{b}}, or non-zero {{c}} remains.",
          chunkTpls: ["while ({{a}} != nullptr || ", "{{b}} != nullptr || ", "{{c}} != 0)"]
        }
      ]
    },
    {
      id: "ll-dll-hard",
      topicId: "08_linked_lists",
      title: "Doubly Linked Lists & Clone With Random Pointer",
      flashcard: {
        syntax: "node->prev->next = node->next; node->next->prev = node->prev; | swap(cur->prev, cur->next);",
        gotcha: "When reversing a DLL, swapping prev and next means the original next node is now at cur->prev! For Copy List with Random Pointer (O(1) space), interleave cloned nodes (cur->next = copy) before setting copy->random = cur->random->next.",
        useCase: "Delete/Reverse DLL, Delete all occurrences in DLL, Copy List with Random Pointer, Flatten LL, LRU Cache prep."
      },
      blueprints: [
        {
          id: "dll-unlink-mid",
          subtopicId: "ll-dll-hard",
          tier: 1,
          pool: { n: ["node", "cur", "del"] },
          promptTpl: "Unlink interior DLL node {{n}} (assume both prev and next are non-null) by connecting its neighbors.",
          chunkTpls: ["{{n}}->prev->next = {{n}}->next; ", "{{n}}->next->prev = {{n}}->prev;"]
        },
        {
          id: "dll-reverse-step",
          subtopicId: "ll-dll-hard",
          tier: 2,
          pool: { c: ["cur", "curr"] },
          promptTpl: "Swap {{c}}->prev and {{c}}->next to reverse a DLL node, then advance {{c}} to the original next node.",
          chunkTpls: ["swap({{c}}->prev, {{c}}->next); ", "{{c}} = {{c}}->prev;"]
        },
        {
          id: "ll-clone-interleave",
          subtopicId: "ll-dll-hard",
          tier: 2,
          pool: { c: ["cur", "p"], cp: ["copy", "clone"] },
          promptTpl: "In Copy List with Random Pointer (Pass 1), insert new Node({{c}}->val) right after {{c}} and advance {{c}} past it.",
          chunkTpls: [
            "Node* {{cp}} = new Node({{c}}->val); ",
            "{{cp}}->next = {{c}}->next; ",
            "{{c}}->next = {{cp}}; ",
            "{{c}} = {{cp}}->next;"
          ]
        },
        {
          id: "ll-clone-random",
          subtopicId: "ll-dll-hard",
          tier: 3,
          pool: { c: ["cur", "p"] },
          promptTpl: "In Copy List with Random Pointer (Pass 2, interleaved), wire the cloned node's random pointer if {{c}}->random exists.",
          chunkTpls: ["if ({{c}}->random != nullptr) ", "{{c}}->next->random = ", "{{c}}->random->next;"]
        }
      ]
    }
  ],
  bossTasks: [
    {
      id: "boss-ll-1",
      topicId: "08_linked_lists",
      subtopicId: "ll-reverse",
      isBoss: true,
      tier: 3,
      promptTpl: "Iteratively reverse singly linked list starting at head and return the new head (prev).",
      chunkTpls: [
        "ListNode* prev = nullptr, *cur = head;\n",
        "while (cur != nullptr) {\n",
        "    ListNode* nxt = cur->next;\n",
        "    cur->next = prev;\n",
        "    prev = cur;\n",
        "    cur = nxt;\n",
        "}\n",
        "return prev;"
      ]
    },
    {
      id: "boss-ll-2",
      topicId: "08_linked_lists",
      subtopicId: "ll-fast-slow",
      isBoss: true,
      tier: 3,
      promptTpl: "Detect cycle start in linked list head using Floyd's algorithm: inside while (fast && fast->next), advance pointers and on collision find & return entry.",
      chunkTpls: [
        "slow = slow->next;\n",
        "fast = fast->next->next;\n",
        "if (slow == fast) {\n",
        "    slow = head;\n",
        "    while (slow != fast) { slow = slow->next; fast = fast->next; }\n",
        "    return slow;\n",
        "}"
      ]
    },
    {
      id: "boss-ll-3",
      topicId: "08_linked_lists",
      subtopicId: "ll-basics",
      isBoss: true,
      tier: 3,
      promptTpl: "Merge two sorted lists l1 and l2 using stack dummy(0) and tail pointer; attach remaining nodes and return dummy.next.",
      chunkTpls: [
        "ListNode dummy(0), *tail = &dummy;\n",
        "while (l1 != nullptr && l2 != nullptr) {\n",
        "    if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }\n",
        "    else { tail->next = l2; l2 = l2->next; }\n",
        "    tail = tail->next;\n",
        "}\n",
        "tail->next = (l1 != nullptr) ? l1 : l2;\n",
        "return dummy.next;"
      ]
    },
    {
      id: "boss-ll-4",
      topicId: "08_linked_lists",
      subtopicId: "ll-dll-hard",
      isBoss: true,
      tier: 3,
      promptTpl: "Reverse a Doubly Linked List starting at head in-place and return the new head (newHead).",
      chunkTpls: [
        "Node* cur = head, *newHead = nullptr;\n",
        "while (cur != nullptr) {\n",
        "    newHead = cur;\n",
        "    swap(cur->prev, cur->next);\n",
        "    cur = cur->prev;\n",
        "}\n",
        "return newHead;"
      ]
    }
  ]
};
