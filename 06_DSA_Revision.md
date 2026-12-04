# Data Structures & Algorithms: Complete Revision Notes (MCQ + coding rounds)

**Legend:** ⭐ = asked very often · ⚠️ = trap. Code templates are in Java.

**Contents**
1. Complexity analysis
2. Arrays & strings patterns
3. Searching & binary search
4. Sorting
5. Recursion & backtracking
6. Linked lists
7. Stacks & queues
8. Hashing
9. Trees (binary trees, BST, AVL, RB, heaps, trie, segment tree, Fenwick)
10. Graphs
11. Greedy
12. Dynamic programming
13. Bit manipulation
14. Math for coding rounds
15. Complexity cheat table
16. Formula & trap list

---

## 1. Complexity Analysis ⭐⭐⭐

- **Big-O** = upper bound, **Ω** = lower bound, **Θ** = tight bound. Usually quoted for the worst case.
- Order: O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!) < O(nⁿ).
- log n grows slower than any power nᵉ; any exponential beats any polynomial. log₂ n vs log₁₀ n differ by a constant → same Big-O.
- Rough limit: ~10⁸ simple operations per second.

| n | Feasible complexity |
|---|---|
| ≤ 10–12 | O(n!), O(n·2ⁿ) |
| ≤ 20–25 | O(2ⁿ) |
| ≤ 500 | O(n³) |
| ≤ 5,000 | O(n²) |
| ≤ 10⁶ | O(n log n) |
| ≤ 10⁸ | O(n) |
| > 10⁸ | O(log n), O(1) |

**Recurrences** ⭐⭐
| Recurrence | Solution | Example |
|---|---|---|
| T(n) = T(n/2) + 1 | O(log n) | Binary search |
| T(n) = T(n−1) + 1 | O(n) | Linear recursion |
| T(n) = 2T(n/2) + n | O(n log n) | Merge sort |
| T(n) = 2T(n/2) + 1 | O(n) | Tree traversal |
| T(n) = T(n−1) + n | O(n²) | Selection/insertion worst, quicksort worst |
| T(n) = 2T(n−1) + 1 | O(2ⁿ) | Tower of Hanoi (2ⁿ − 1 moves) |
| T(n) = T(n−1) + T(n−2) | O(φⁿ) ≈ O(1.618ⁿ) | Naive Fibonacci |
| T(n) = T(n/2) + n | O(n) | Quickselect (avg-ish) |
| T(n) = 7T(n/2) + n² | O(n^2.81) | Strassen |

**Master theorem**: T(n) = aT(n/b) + f(n). Compare f(n) with n^(log_b a):
1. f smaller (polynomially) → Θ(n^(log_b a))
2. equal → Θ(n^(log_b a) · log n)
3. f larger (+ regularity) → Θ(f(n))

- Loop patterns: `for (i=1; i<n; i*=2)` → O(log n); nested `for i<n, for j<i` → O(n²); `for i<n, for j=i; j<n; j+=i` → O(n log n) (harmonic series); `while (i*i <= n)` → O(√n).
- Amortized: ArrayList add = O(1) amortized (doubling); union-find with path compression + rank ≈ O(α(n)).
- Space: recursion uses stack space O(depth).

---

## 2. Arrays & Strings Patterns ⭐⭐⭐

| Pattern | Use | Complexity |
|---|---|---|
| **Two pointers** | sorted pair sum, remove duplicates, reverse, merge two sorted arrays, container with most water | O(n) |
| **Sliding window** | longest substring without repeats, max sum subarray of size k, min window substring | O(n) |
| **Prefix sum** | range sum queries: sum(l..r) = P[r+1] − P[l]; subarray sum = k (with HashMap of prefix counts) | O(n) build, O(1) query |
| **Difference array** | many range-add updates, then final array | O(n + q) |
| **Kadane** | max subarray sum | O(n) |
| **Dutch national flag** | sort 0s, 1s, 2s in one pass | O(n), O(1) space |
| **Boyer–Moore voting** | majority element (> n/2) | O(n), O(1) space |
| **Hashing** | two-sum unsorted, anagrams, frequency counting | O(n) |
| **Monotonic stack** | next greater/smaller element, histogram largest rectangle, stock span | O(n) |
| **Cyclic sort** | numbers in range 1..n: missing/duplicate | O(n) |

```java
// Kadane (works with all-negative arrays)
int best = a[0], cur = a[0];
for (int i = 1; i < n; i++) { cur = Math.max(a[i], cur + a[i]); best = Math.max(best, cur); }

// Sliding window: longest substring without repeating chars
int[] last = new int[128]; Arrays.fill(last, -1);
int ans = 0;
for (int l = 0, r = 0; r < s.length(); r++) {
    l = Math.max(l, last[s.charAt(r)] + 1);
    last[s.charAt(r)] = r;
    ans = Math.max(ans, r - l + 1);
}

// Subarray sum equals k (works with negatives)
Map<Integer, Integer> cnt = new HashMap<>(); cnt.put(0, 1);
int sum = 0, count = 0;
for (int x : a) { sum += x; count += cnt.getOrDefault(sum - k, 0); cnt.merge(sum, 1, Integer::sum); }
```
- Strings: palindrome check (two pointers), anagram (count array of 26), reverse words, KMP (O(n + m) pattern matching using LPS array), Rabin–Karp (rolling hash, average O(n + m)), Z-algorithm, Manacher (longest palindromic substring O(n)); naive pattern matching O(n·m).
- Number of substrings of length-n string = n(n+1)/2; subsequences = 2ⁿ; permutations = n!.
- Rotate array by k: reverse whole, reverse first k, reverse rest (O(n), O(1)).

---

## 3. Searching ⭐⭐⭐

- Linear search O(n); **binary search O(log n) on sorted data**; max comparisons ≈ ⌊log₂ n⌋ + 1.
- Interpolation search O(log log n) avg on uniform data, O(n) worst. Jump search O(√n). Exponential search O(log n) (unbounded arrays). Ternary search for unimodal functions.

```java
// Standard: returns index or -1
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;     // ⚠️ (lo+hi)/2 can overflow
    if (a[mid] == key) return mid;
    if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
}
return -1;

// Lower bound: first index with a[i] >= key  (upper bound: change to a[mid] > key)
int lo = 0, hi = n;
while (lo < hi) { int mid = (lo + hi) >>> 1; if (a[mid] < key) lo = mid + 1; else hi = mid; }
return lo;
```
- **Binary search on the answer** ⭐: when "is answer x feasible?" is monotonic (min capacity to ship in D days, Koko eating bananas, aggressive cows, book allocation, sqrt(x)).
- Rotated sorted array: one half is always sorted; check which and narrow. Peak element: compare `a[mid]` with `a[mid+1]`.
- Search in row+column sorted matrix: start top-right, O(m + n).

---

## 4. Sorting ⭐⭐⭐

| Algorithm | Best | Average | Worst | Space | Stable | In-place | Notes |
|---|---|---|---|---|---|---|---|
| Bubble | O(n) (with swap flag) | O(n²) | O(n²) | O(1) | ✔ | ✔ | n−1 passes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | ✘ | ✔ | **Minimum swaps: O(n)** (≤ n−1) |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | ✔ | ✔ | Best for nearly sorted / small n; online |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | ✔ | ✘ | Good for linked lists, external sorting |
| Quick | O(n log n) | O(n log n) | **O(n²)** | O(log n) stack | ✘ | ✔ | Worst on sorted input with first/last pivot; randomized pivot fixes |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | ✘ | ✔ | |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(k) | ✔ | ✘ | Small integer range k |
| Radix (LSD) | O(d(n + b)) | | | O(n + b) | ✔ | ✘ | Uses stable counting sort per digit |
| Bucket | O(n + k) | O(n + k) | O(n²) | O(n) | ✔ | ✘ | Uniformly distributed floats |
| Shell | O(n log n) | ~O(n^1.3) | O(n²) | O(1) | ✘ | ✔ | Gap-insertion sort |
| Tim sort | O(n) | O(n log n) | O(n log n) | O(n) | ✔ | ✘ | Python; Java objects |

- **Comparison-sort lower bound: Ω(n log n)** (decision tree: log₂(n!) comparisons). Counting/radix beat it by not comparing.
- Stable = equal keys keep relative order (matters when sorting by multiple keys).
- Number of inversions = number of swaps in bubble sort = shifts in insertion sort; count with merge sort in O(n log n).
- Quick sort: partition schemes Lomuto/Hoare; average comparisons ≈ 1.39 n log₂ n; recursion depth O(n) worst. Merge sort comparisons ≤ n log n.
- Java: `Arrays.sort(int[])` = dual-pivot quicksort; `Arrays.sort(Object[])`/`Collections.sort` = TimSort (stable).
- k-th smallest: quickselect O(n) avg (O(n²) worst; median-of-medians O(n) worst) or heap O(n log k).
- Merge k sorted lists: min-heap → O(N log k).

---

## 5. Recursion & Backtracking ⭐⭐

- Needs base case + progress toward it; else `StackOverflowError`. Tail recursion isn't optimized in Java.
- Classic outputs: factorial, Fibonacci (naive O(2ⁿ) → memo O(n)), power (fast exponentiation O(log n)), Tower of Hanoi (2ⁿ − 1 moves), GCD.
- Backtracking template: choose → explore → un-choose.
```java
void backtrack(List<Integer> cur, int start) {
    result.add(new ArrayList<>(cur));            // ⚠️ copy, not the same reference
    for (int i = start; i < n; i++) {
        cur.add(nums[i]);
        backtrack(cur, i + 1);
        cur.remove(cur.size() - 1);
    }
}
```
- Subsets: 2ⁿ (O(n·2ⁿ)); permutations: n! (O(n·n!)); combinations C(n, k); N-Queens (4-queens has 2 solutions, 8-queens has 92); Sudoku; rat in a maze; word search; generate valid parentheses (Catalan count).

---

## 6. Linked Lists ⭐⭐

- Types: singly, doubly, circular (singly/doubly). Doubly uses more memory but O(1) delete given the node.

| Operation | Array | Singly LL |
|---|---|---|
| Access k-th | O(1) | O(n) |
| Insert/delete at head | O(n) | O(1) |
| Insert at tail | O(1) amortized | O(1) with tail pointer, else O(n) |
| Delete given node | O(n) | O(n) singly (need prev), O(1) doubly |
| Search | O(n) (O(log n) if sorted) | O(n) (no binary search) |

- **Floyd's cycle detection** (slow 1 step, fast 2 steps): meet ⇒ cycle; reset one pointer to head and move both 1 step → meeting point = cycle start. O(n), O(1) space.
- Middle: slow/fast pointers (fast reaches end → slow at middle). N-th from end: move first pointer n ahead.
- Reverse (iterative):
```java
ListNode prev = null, cur = head;
while (cur != null) { ListNode next = cur.next; cur.next = prev; prev = cur; cur = next; }
return prev;
```
- Merge two sorted lists (dummy node), intersection point of two lists (length difference or two-pointer switching), palindrome list (reverse second half), LRU cache = HashMap + doubly linked list (O(1) get/put), remove duplicates, add two numbers.
- Merge sort is preferred for linked lists (no random access needed).

---

## 7. Stacks & Queues ⭐⭐⭐

- **Stack** (LIFO): push, pop, peek O(1). Uses: function calls/recursion, undo, balanced parentheses, expression evaluation & conversion, DFS, backtracking, browser back.
- **Queue** (FIFO): enqueue, dequeue O(1). Uses: BFS, scheduling, buffers, printer queue.
- **Circular queue** (array of size n): `rear = (rear + 1) % n`; full when `(rear + 1) % n == front` (one slot wasted) or with a count.
- **Deque**: both ends. **Priority queue**: heap-based.
- Stack via two queues / queue via two stacks (amortized O(1) dequeue).
- Expression conversion ⭐⭐: infix → postfix with an operator stack (pop higher/equal precedence for left-assoc operators; `^` right-assoc). Postfix evaluation: push operands; on operator pop two (second popped is the left operand).
  - Example: `A + B * C` → postfix `A B C * +`, prefix `+ A * B C`.
  - `(A + B) * (C - D)` → postfix `A B + C D - *`.
  - Postfix `2 3 1 * + 9 -` = 2 + 3 − 9 = **−4**.
- Valid parentheses, min-stack (O(1) getMin with second stack), next greater element (monotonic stack), largest rectangle in histogram, sliding-window maximum (monotonic deque, O(n)).
- Stack permutation / number of possible pop sequences for n pushes = **Catalan(n)**.
- Java: use `ArrayDeque` for both stack and queue (not `Stack`).

---

## 8. Hashing ⭐⭐

- Hash function maps key → index; good one is fast and uniform. Division method `h(k) = k mod m` (m prime, not a power of 2).
- **Load factor α = n / m**. Expected search O(1 + α).
- Collision resolution:
  - **Separate chaining**: linked lists per bucket; α can exceed 1; deletion easy.
  - **Open addressing** (α < 1): linear probing `(h + i) mod m` → **primary clustering**; quadratic probing `(h + i²) mod m` → secondary clustering; **double hashing** `(h1 + i·h2) mod m` → best distribution. Deletion needs tombstones.
- Example: m = 7, keys 50, 700, 76, 85, 92, 73, 101 with h = k mod 7 and linear probing: 50→1, 700→0, 76→6, 85→1 (collision)→2, 92→1→2→3, 73→3→4, 101→3→4→5.
- Rehashing when α crosses a threshold (Java HashMap: 0.75). Worst-case lookup O(n) (all collide); Java 8 turns long chains into trees (O(log n)).
- Uses: frequency counts, two-sum, detecting duplicates, caching, anagram grouping, consistent hashing in distributed systems.

---

## 9. Trees ⭐⭐⭐

### 9.1 Terminology & binary tree formulas
- Root, parent, child, leaf, sibling, ancestor, depth (edges from root), height (edges on longest path to a leaf; some books count nodes ⚠️), level, degree (number of children), subtree.
- A tree with n nodes has **n − 1 edges**.
- Binary tree with height h (root height 0): max nodes **2^(h+1) − 1**, min nodes h + 1. Max nodes at level i = 2ⁱ.
- n nodes → min height ⌈log₂(n+1)⌉ − 1, max height n − 1 (skewed).
- **Leaves = (nodes with 2 children) + 1** in any binary tree (n₀ = n₂ + 1) ⭐.
- Full/strict binary tree (0 or 2 children): with i internal nodes → leaves = i + 1, total = 2i + 1.
- Complete binary tree: all levels full except last, filled left to right (heaps). Perfect: all levels full. Balanced: heights of subtrees differ ≤ 1.
- k-ary tree with i internal nodes: n = k·i + 1, leaves = (k − 1)·i + 1.
- Null pointers in a binary tree with n nodes = n + 1.

### 9.2 Traversals ⭐⭐⭐
- **Preorder** (Root, Left, Right), **Inorder** (Left, Root, Right), **Postorder** (Left, Right, Root), **Level order** (BFS with queue). All O(n).
- **Inorder of a BST = sorted order** ⭐.
- Unique tree reconstruction: **inorder + preorder** or **inorder + postorder** (or inorder + level order) → unique. **Preorder + postorder → not unique** in general (unique only for full binary trees) ⚠️.
- Iterative inorder uses a stack; Morris traversal uses O(1) extra space.
- Example tree: root 1, left 2 (children 4, 5), right 3 → Pre: 1 2 4 5 3 · In: 4 2 5 1 3 · Post: 4 5 2 3 1 · Level: 1 2 3 4 5.
- Common problems: height, diameter (longest path between any two nodes), LCA, check balanced, mirror/symmetric, views (left/right/top/bottom), zigzag traversal, path sum, serialize/deserialize.

### 9.3 Binary Search Tree ⭐⭐⭐
- Left subtree < node < right subtree (all nodes, not just children).
- Search/insert/delete: O(h) → O(log n) balanced, **O(n) skewed** (inserting sorted data).
- Delete: leaf → remove; one child → replace by child; two children → replace by **inorder successor** (min of right subtree) or predecessor.
- Validate BST using min/max bounds (or inorder strictly increasing). k-th smallest = k-th in inorder.
- **Number of structurally different binary trees with n nodes = number of BSTs with n distinct keys = Catalan(n) = C(2n, n)/(n + 1)**: 1, 1, 2, **5**, **14**, 42, 132, 429 (n = 0…7) ⭐⭐. Labeled binary trees = Catalan(n)·n!.

### 9.4 Balanced trees
- **AVL**: balance factor (height(left) − height(right)) ∈ {−1, 0, 1}. Rotations: LL → right rotation, RR → left rotation, LR → left then right, RL → right then left. Height ≤ ~1.44 log₂ n. Min nodes for height h: N(h) = N(h−1) + N(h−2) + 1 (N(0)=1, N(1)=2 → 1, 2, 4, 7, 12, 20…). More rotations on insert/delete; faster lookups.
- **Red–Black**: every node red/black; root black; leaves (NIL) black; no two consecutive reds; every root-to-leaf path has the same number of black nodes. Height ≤ 2 log₂(n + 1). Fewer rotations than AVL (used by Java TreeMap, C++ map, Linux CFS).
- **B-tree / B+ tree**: multiway balanced trees for disks/DB indexes (see DBMS notes). Splay tree (recently accessed moved to root; amortized O(log n)).

### 9.5 Heaps ⭐⭐⭐
- Complete binary tree in an array. Max-heap: parent ≥ children; min-heap: parent ≤ children.
- 0-indexed: parent (i−1)/2, left 2i+1, right 2i+2. 1-indexed: parent i/2, left 2i, right 2i+1.
- insert O(log n) (sift up), extract O(log n) (sift down), peek O(1), **build heap O(n)** (bottom-up heapify) ⭐, heap sort O(n log n), search O(n).
- Leaves are at indices ⌊n/2⌋ … n−1 (0-indexed); height = ⌊log₂ n⌋.
- In a max-heap the minimum is among the leaves; k-th largest via min-heap of size k (O(n log k)); median of a stream with two heaps.
- Decrease-key O(log n) (binary heap); Fibonacci heap: O(1) amortized decrease-key.

### 9.6 Trie, segment tree, Fenwick tree
- **Trie**: prefix tree; insert/search O(L) (L = word length); autocomplete, prefix counting, word dictionaries. Space heavy (alphabet × nodes).
- **Segment tree**: range query (sum/min/max) + point update in O(log n); build O(n); array size ~4n; lazy propagation for range updates.
- **Fenwick tree (BIT)**: prefix sums with point updates in O(log n); `i += i & -i` (update), `i -= i & -i` (query).
- **Disjoint Set Union** in section 10.

---

## 10. Graphs ⭐⭐⭐

### 10.1 Basics
- Directed/undirected, weighted/unweighted, cyclic/acyclic (DAG), connected/disconnected, simple (no loops or multi-edges).
- **Handshake lemma**: Σ degrees = 2E → number of odd-degree vertices is even.
- Undirected simple graph: max edges **n(n−1)/2**; directed: **n(n−1)**. Tree: n − 1 edges, connected, acyclic. Forest with k trees: n − k edges.
- Number of labeled spanning trees of Kₙ = **n^(n−2)** (Cayley). Number of possible simple undirected graphs on n labeled vertices = 2^(n(n−1)/2).
- Euler path: 0 or 2 odd-degree vertices (connected); Euler circuit: all degrees even. Hamiltonian path/cycle: visits every vertex once (NP-complete).
- Bipartite ⇔ no odd-length cycle ⇔ 2-colorable (check with BFS/DFS).
- Planar graph: E ≤ 3V − 6 (V ≥ 3); Euler's formula V − E + F = 2.

| Representation | Space | Edge check | Iterate neighbors | Best for |
|---|---|---|---|---|
| Adjacency matrix | O(V²) | O(1) | O(V) | Dense graphs |
| Adjacency list | O(V + E) | O(degree) | O(degree) | Sparse graphs |
| Edge list | O(E) | O(E) | O(E) | Kruskal |

### 10.2 Traversals ⭐⭐⭐
- **BFS**: queue; shortest path in **unweighted** graphs; level order; O(V + E) with list (O(V²) with matrix).
- **DFS**: stack/recursion; cycle detection, topological sort, connected components, SCCs, bridges/articulation points; O(V + E).
- DFS edge types (directed): tree, back (→ **cycle**), forward, cross. Undirected DFS has only tree and back edges.
```java
// BFS shortest distances (unweighted)
int[] dist = new int[n]; Arrays.fill(dist, -1);
Deque<Integer> q = new ArrayDeque<>(); q.offer(src); dist[src] = 0;
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.offer(v); }
}
```
- Cycle detection: undirected → DFS with parent check, or union-find; directed → DFS with recursion-stack (white/gray/black colors), or Kahn's algorithm (if not all vertices processed → cycle).
- **Topological sort** (only for DAGs; not unique): Kahn's (BFS with indegree 0 queue) or DFS finishing order reversed; O(V + E). Uses: task scheduling, course schedule, build order.

### 10.3 Shortest paths ⭐⭐⭐
| Algorithm | Problem | Negative weights | Complexity |
|---|---|---|---|
| BFS | Single source, unweighted | n/a | O(V + E) |
| 0-1 BFS | Weights 0/1 | n/a | O(V + E) (deque) |
| **Dijkstra** | Single source, non-negative weights | ✘ (gives wrong answers) | O((V + E) log V) with binary heap; O(V²) with array |
| **Bellman–Ford** | Single source | ✔; **detects negative cycles** (V-th relaxation still improves) | O(V·E); V − 1 relaxation rounds |
| **Floyd–Warshall** | All pairs | ✔ (no negative cycles; negative diagonal = negative cycle) | O(V³), DP over intermediate vertices |
| DAG shortest path | Single source in DAG | ✔ | O(V + E) via topological order |
| Johnson's | All pairs, sparse | ✔ | O(V·E log V) |

```java
// Dijkstra
int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE); dist[src] = 0;
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[1], b[1]));
pq.offer(new int[]{src, 0});
while (!pq.isEmpty()) {
    int[] top = pq.poll(); int u = top[0];
    if (top[1] > dist[u]) continue;                 // stale entry
    for (int[] e : adj.get(u)) {                    // e = {v, w}
        if (dist[u] + e[1] < dist[e[0]]) { dist[e[0]] = dist[u] + e[1]; pq.offer(new int[]{e[0], dist[e[0]]}); }
    }
}
```

### 10.4 Minimum spanning tree ⭐⭐⭐
- MST: connects all V vertices with V − 1 edges and minimum total weight (connected, undirected, weighted graph).
- **Kruskal** (greedy on edges): sort edges, add if no cycle (union-find). O(E log E). Good for sparse graphs.
- **Prim** (greedy on vertices): grow from a start vertex using a min-heap of crossing edges. O(E log V) with heap; O(V²) with matrix → good for dense graphs.
- Unique MST if all edge weights are distinct. Cut property (lightest edge crossing a cut is in some MST), cycle property (heaviest edge in a cycle isn't in the MST). Max edge in MST minimizes the bottleneck. Borůvka's algorithm also O(E log V).
- ⚠️ MST ≠ shortest-path tree.

### 10.5 Union-Find (DSU) ⭐⭐
```java
int[] parent, rank;
int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }   // path compression
boolean union(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;                       // already connected → cycle
    if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
    parent[b] = a; if (rank[a] == rank[b]) rank[a]++;
    return true;
}
```
Near O(1) amortized per operation (inverse Ackermann α(n)). Uses: Kruskal, connected components, cycle detection, accounts merge.

### 10.6 Other graph algorithms
- **Strongly connected components** (directed): Kosaraju (2 DFS passes + transpose graph) or Tarjan (low-link), O(V + E).
- Bridges and articulation points: Tarjan's DFS with discovery/low times, O(V + E).
- Flood fill / number of islands (grid BFS/DFS). Grid neighbors via `int[][] dirs = { {1,0}, {-1,0}, {0,1}, {0,-1} }`.
- Max flow: Ford–Fulkerson / Edmonds–Karp O(V·E²); max-flow = min-cut.
- Travelling salesman (NP-hard): DP with bitmask O(n²·2ⁿ). Graph coloring (NP-complete for k ≥ 3).
- A* search: Dijkstra + heuristic.

---

## 11. Greedy ⭐⭐

- Make the locally best choice; works only with **greedy-choice property + optimal substructure**. Prove it or find a counterexample (e.g., coin change with coins {1, 3, 4} for 6: greedy 4+1+1 = 3 coins, optimal 3+3 = 2 ⚠️).
| Problem | Greedy rule | Complexity |
|---|---|---|
| Activity selection / max non-overlapping intervals | Sort by **finish time**, pick compatible | O(n log n) |
| Fractional knapsack | Sort by value/weight ratio | O(n log n) |
| **0/1 knapsack** | ⚠️ Greedy fails → DP | |
| Huffman coding | Repeatedly merge two least frequent (min-heap); prefix-free optimal codes | O(n log n) |
| Job sequencing with deadlines | Sort by profit, place in latest free slot | O(n²) / O(n log n) with DSU |
| Minimum platforms / meeting rooms | Sort arrivals & departures (or heap) | O(n log n) |
| Kruskal, Prim, Dijkstra | Greedy graph algorithms | |
| Jump game, gas station, assign cookies, minimum coins (canonical systems like ₹1,2,5,10…) | | |
- Huffman example: frequencies a:5, b:9, c:12, d:13, e:16, f:45 → total cost (weighted path length) = 224 bits; f gets a 1-bit code.

---

## 12. Dynamic Programming ⭐⭐⭐

- Use when there are **overlapping subproblems + optimal substructure**. Top-down (memoization, recursion + cache) vs bottom-up (tabulation, loops; can often reduce space).
- DP vs divide & conquer: D&C subproblems don't overlap (merge sort); DP subproblems do (Fibonacci).
- Steps: define state → recurrence → base cases → order of computation → answer location.

| Problem | Recurrence / idea | Complexity |
|---|---|---|
| Fibonacci / climbing stairs | f(n) = f(n−1) + f(n−2) | O(n), O(1) space |
| **0/1 knapsack** | dp[i][w] = max(dp[i−1][w], val[i] + dp[i−1][w − wt[i]]) | O(n·W) (pseudo-polynomial) |
| Unbounded knapsack / coin change (min coins) | dp[x] = min(dp[x], dp[x − c] + 1) | O(n·amount) |
| Coin change (number of ways) | outer loop coins, inner loop amount: dp[x] += dp[x − c] (combinations) | O(n·amount) |
| **LCS** | equal: dp[i−1][j−1] + 1 else max(dp[i−1][j], dp[i][j−1]) | O(m·n) |
| **LIS** | O(n²) DP, or **O(n log n)** with patience sorting + binary search | |
| **Edit distance** (Levenshtein) | equal: dp[i−1][j−1] else 1 + min(insert, delete, replace) | O(m·n) |
| Longest palindromic subsequence | LCS(s, reverse(s)) | O(n²) |
| Matrix chain multiplication | dp[i][j] = min over k (dp[i][k] + dp[k+1][j] + p[i−1]·p[k]·p[j]) | O(n³) |
| Subset sum / partition equal sum | boolean dp over sums | O(n·S) |
| Rod cutting | unbounded knapsack style | O(n²) |
| Max path sum in grid / unique paths | dp[i][j] from top & left; unique paths in m×n grid = C(m+n−2, m−1) | O(m·n) |
| House robber | dp[i] = max(dp[i−1], dp[i−2] + a[i]) | O(n) |
| Egg drop, word break, palindrome partitioning, longest common substring | | |
| TSP with bitmask | dp[mask][i] | O(n²·2ⁿ) |

```java
// LIS in O(n log n)
int[] tails = new int[n]; int len = 0;
for (int x : a) {
    int i = Arrays.binarySearch(tails, 0, len, x);
    if (i < 0) i = -(i + 1);
    tails[i] = x;
    if (i == len) len++;
}
// len = length of LIS (strictly increasing)

// 0/1 knapsack, 1-D (iterate weight backwards!)
int[] dp = new int[W + 1];
for (int i = 0; i < n; i++)
    for (int w = W; w >= wt[i]; w--) dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
// ⚠️ iterating w forwards turns it into the UNBOUNDED knapsack
```
- LCS example: "ABCBDAB" & "BDCABA" → length 4 (e.g., "BCBA"). Edit distance "kitten" → "sitting" = 3.
- Matrix chain: A(10×30), B(30×5), C(5×60): (AB)C = 1500 + 3000 = 4500; A(BC) = 9000 + 18000 = 27000 → 4500 optimal. Number of ways to parenthesize n matrices = Catalan(n − 1).

---

## 13. Bit Manipulation ⭐⭐

| Trick | Code |
|---|---|
| Check i-th bit | `(n >> i) & 1` |
| Set / clear / toggle i-th bit | `n \| (1 << i)`, `n & ~(1 << i)`, `n ^ (1 << i)` |
| Is power of two | `n > 0 && (n & (n - 1)) == 0` |
| Clear lowest set bit | `n & (n - 1)` (Brian Kernighan popcount loop) |
| Isolate lowest set bit | `n & -n` |
| Count set bits | `Integer.bitCount(n)` |
| Odd/even | `(n & 1) == 1` |
| Swap without temp | `a ^= b; b ^= a; a ^= b;` |
| Multiply/divide by 2ᵏ | `n << k`, `n >> k` |
| Iterate all subsets of n items | `for (int mask = 0; mask < (1 << n); mask++)` |
- XOR facts: x ^ x = 0, x ^ 0 = x, commutative/associative → single number among pairs = XOR of all; missing number = XOR of 1..n with array. XOR of 1..n follows the pattern n, 1, n+1, 0 by n % 4 = 0, 1, 2, 3.
- Two's complement: −x = ~x + 1. Range of k-bit signed: −2^(k−1) to 2^(k−1) − 1.

---

## 14. Math for Coding Rounds ⭐⭐

- **GCD** (Euclid) O(log min(a, b)): `gcd(a, b) = b == 0 ? a : gcd(b, a % b)`; `lcm = a / gcd * b` (divide first to avoid overflow).
- **Sieve of Eratosthenes**: primes up to n in O(n log log n); mark from i·i. Primality by trial division up to √n.
- **Fast power** (binary exponentiation) O(log b): 
```java
long power(long a, long b, long mod) {
    long res = 1; a %= mod;
    while (b > 0) { if ((b & 1) == 1) res = res * a % mod; a = a * a % mod; b >>= 1; }
    return res;
}
```
- Modulo 10⁹ + 7 (prime): (a + b) % m, (a·b) % m (use long), subtraction `((a − b) % m + m) % m`, division via modular inverse `power(b, m − 2, m)` (Fermat).
- nCr: Pascal's triangle C(n, r) = C(n−1, r−1) + C(n−1, r) (O(n²)), or factorials + inverse factorials. C(n, r) = C(n, n−r).
- Catalan(n) = C(2n, n)/(n + 1): BSTs with n keys, valid parentheses with n pairs, triangulations of an (n+2)-gon, Dyck paths, stack-sortable permutations.
- Number of trailing zeros in n! = Σ ⌊n/5ᵏ⌋ (100! → 24). Number of divisors from prime factorization: Π(eᵢ + 1). Sum 1..n = n(n+1)/2; squares n(n+1)(2n+1)/6.
- Digits of n = ⌊log₁₀ n⌋ + 1. Reverse a number with `% 10` and `/ 10`. Armstrong, palindrome, perfect numbers are common easy questions.

---

## 15. Complexity Cheat Table ⭐⭐⭐

| Data structure | Access | Search | Insert | Delete | Notes |
|---|---|---|---|---|---|
| Array | O(1) | O(n) | O(n) | O(n) | |
| Dynamic array (ArrayList) | O(1) | O(n) | O(1) amortized at end | O(n) | |
| Singly linked list | O(n) | O(n) | O(1) at head | O(1) at head | |
| Stack / Queue | O(n) | O(n) | O(1) | O(1) | |
| Hash table | n/a | O(1) avg, O(n) worst | O(1) avg | O(1) avg | |
| BST | O(log n) avg | O(log n) avg, **O(n) worst** | same | same | |
| AVL / Red-Black | O(log n) | O(log n) | O(log n) | O(log n) | |
| Binary heap | O(1) top | O(n) | O(log n) | O(log n) extract | build O(n) |
| Trie | n/a | O(L) | O(L) | O(L) | |
| Segment tree | n/a | O(log n) range query | O(log n) update | | build O(n) |

| Algorithm | Time |
|---|---|
| BFS / DFS | O(V + E) |
| Dijkstra (heap) | O((V + E) log V) |
| Bellman–Ford | O(V·E) |
| Floyd–Warshall | O(V³) |
| Kruskal | O(E log E) |
| Prim (heap) | O(E log V) |
| Topological sort | O(V + E) |
| KMP | O(n + m) |
| Matrix multiplication (naive) | O(n³) |

---

## 16. Formula & Trap List ⭐⭐⭐
1. Binary search needs sorted data; mid = lo + (hi − lo)/2 to avoid overflow.
2. Quick sort worst O(n²) on already-sorted input with fixed pivot; merge sort always O(n log n) but O(n) space.
3. Stable sorts: bubble, insertion, merge, counting, radix, Tim. Unstable: selection, quick, heap, shell.
4. Selection sort does the fewest swaps; insertion sort is best for nearly sorted data.
5. Comparison sorting lower bound Ω(n log n).
6. Build heap is O(n), not O(n log n).
7. Leaves = degree-2 nodes + 1. Tree with n nodes has n − 1 edges.
8. Max nodes in binary tree of height h = 2^(h+1) − 1 (root height 0).
9. BSTs with n distinct keys = Catalan(n): 1, 1, 2, 5, 14, 42.
10. Inorder of BST is sorted. Pre + post doesn't determine a unique binary tree.
11. BST worst case O(n) (skewed); AVL/RB guarantee O(log n).
12. AVL needs ≤ 2 rotations per insertion.
13. Dijkstra fails with negative weights; Bellman–Ford handles them and detects negative cycles.
14. BFS gives shortest paths only in unweighted graphs.
15. Topological sort exists only for DAGs.
16. MST has V − 1 edges; unique if all weights are distinct.
17. Max edges: undirected n(n−1)/2, directed n(n−1). Kₙ has n^(n−2) spanning trees.
18. Sum of degrees = 2E.
19. Greedy fails for 0/1 knapsack and arbitrary coin systems; works for fractional knapsack.
20. 0/1 knapsack 1-D DP iterates capacity backwards.
21. Floyd cycle detection: O(1) space.
22. Circular queue full condition (rear + 1) % n == front.
23. Postfix evaluation: second popped value is the left operand.
24. Linear probing → primary clustering; quadratic → secondary; double hashing → least clustering.
25. Tower of Hanoi: 2ⁿ − 1 moves. Naive Fibonacci O(2ⁿ) → memoized O(n).
26. n & (n − 1) == 0 → power of two (for n > 0).
27. Trailing zeros of 100! = 24.
28. Recursion depth ⇒ stack space; deep recursion in Java → StackOverflowError (use iteration for ~10⁵+ depth).
