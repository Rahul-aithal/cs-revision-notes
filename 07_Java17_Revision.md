# Java 17: Complete Revision Notes (MCQ + coding rounds)

**Legend:** ⭐ = asked very often · ⚠️ = trap. Every "output" example in this file was compiled and run with `javac --release 17`.

**Contents**
1. JDK/JRE/JVM and program basics
2. Data types, literals, casting
3. Operators and evaluation traps
4. Control flow (incl. switch expressions)
5. Strings (+ String/StringBuilder methods)
6. Arrays and the `Arrays` class
7. OOP: classes, inheritance, polymorphism, interfaces, modifiers
8. Modern Java (8 → 17) features
9. Exceptions
10. Wrapper classes and autoboxing
11. Collections Framework (+ methods and complexities)
12. Generics
13. Lambdas, functional interfaces, Streams, Optional
14. Input / Output: Scanner, BufferedReader, fast I/O, files, printf
15. Multithreading
16. JVM memory, GC, misc keywords
17. Useful methods cheat sheet (Math, Character, Integer, Collections)
18. Output-prediction trap list (all verified)

---

## 1. Basics ⭐

- **JDK** = JRE + development tools (javac, jar, javadoc, jshell, jdb). **JRE** = JVM + core libraries. **JVM** runs bytecode (.class) → "write once, run anywhere". (Since Java 11 there's no separate JRE download; jlink builds custom runtimes.)
- Compile & run: `javac Main.java` → `Main.class` → `java Main`. Since Java 11 you can run a single file directly: `java Main.java`.
- JVM pipeline: **ClassLoader** (bootstrap → platform → application; parent delegation) → **bytecode verifier** → **interpreter + JIT compiler** (HotSpot) → execution.
- `public static void main(String[] args)`. Also valid: `static public void main(String... args)`, `final` params. ⚠️ Missing `static` or wrong signature → compiles but "main method not found" at runtime.
- A file can have **at most one public top-level class**, and the file name must match it. Any number of non-public classes allowed.
- Identifiers: letters, digits, `_`, `$`; can't start with a digit; case-sensitive. `_` alone is a keyword since Java 9. `var` is a reserved type name (not a keyword). `goto` and `const` are reserved but unused.
- Comments: `//`, `/* */`, `/** javadoc */`.
- Java is **always pass-by-value**. For objects, the value passed is the reference (so you can mutate the object but can't make the caller's variable point elsewhere) ⭐.
- Platform independent (bytecode) but the JVM itself is platform dependent.
- Java 17 is an **LTS** release (Sept 2021). LTS line: 8, 11, 17, 21, 25.

---

## 2. Data Types, Literals, Casting ⭐⭐⭐

| Type | Size | Range / notes | Default (fields/arrays) |
|---|---|---|---|
| byte | 8 bit | −128 to 127 | 0 |
| short | 16 bit | −32,768 to 32,767 | 0 |
| char | 16 bit | 0 to 65,535 (unsigned, UTF-16 code unit) | '\u0000' |
| int | 32 bit | −2³¹ to 2³¹−1 (≈ ±2.1 × 10⁹) | 0 |
| long | 64 bit | −2⁶³ to 2⁶³−1 (≈ ±9.2 × 10¹⁸) | 0L |
| float | 32 bit | ~7 significant digits | 0.0f |
| double | 64 bit | ~15–16 significant digits | 0.0d |
| boolean | JVM-dependent | true/false only (no 0/1!) | false |

- ⚠️ **Local variables have no default**: using an uninitialized local = compile error. Fields and array elements get defaults; object references default to `null`.
- Literals: `int` is the default for integers, `double` for decimals. `long l = 2147483648;` → compile error (need `L`). `float f = 1.1;` → compile error (need `f`). Binary `0b1010`, octal `012` (= 10!), hex `0xFF`, underscores `1_000_000` (not at start/end or next to `.`).
- `char c = 65;` is fine (constant fits) → 'A'. `char` arithmetic gives `int`: `'a' + 'b'` = **195**; `'A' + 1` = **66**; `(char)('A' + 1)` = **'B'**.
- **Widening** (automatic): byte → short → int → long → float → double; char → int. (long → float is allowed though it may lose precision.)
- **Narrowing** needs a cast: `(int) 3.99` = **3**, `(int) -3.99` = **-3** (truncates toward 0), `(byte) 200` = **−56** (wraps).
- ⚠️ Arithmetic on byte/short/char is promoted to **int**: `byte b = 10; b = b + 5;` → **compile error**. But `b += 5;` is fine (compound assignment has an implicit cast): `b += 300` gives **54** (310 wraps).
- Integer overflow wraps silently: `Integer.MAX_VALUE + 1` = **−2147483648**. `Math.abs(Integer.MIN_VALUE)` is still **negative**. Use `long` or `Math.addExact` (throws on overflow).
- ⚠️ `1 << 31` is an int (= −2147483648); use `1L << 31` for a long. Common bug in bitmask/large-product code: `int a = 100000; long p = a * a;` overflows before widening → write `(long) a * a`.
- Floating point: `0.1 + 0.2 == 0.3` is **false** (0.30000000000000004). Compare with an epsilon or use `BigDecimal` for money. `double d = 10 / 4;` = **2.0** (integer division first).
- Division by zero: `5 / 0` → **ArithmeticException**; `5 / 0.0` → **Infinity**; `0.0 / 0.0` → **NaN**; `NaN == NaN` → **false** (use `Double.isNaN`).
- `%` takes the sign of the **dividend**: `-10 % 3` = **−1**, `10 % -3` = **1**. `-7 / 2` = **−3** (truncation). `Math.floorMod(-7, 3)` = 2, `Math.floorDiv(-7, 2)` = −4.
- `var` (Java 10): local type inference only — not for fields, method params, or return types; must be initialized; `var x = null;` is illegal.
- `BigInteger` / `BigDecimal` for arbitrary precision (immutable: `a = a.add(b)`).

---

## 3. Operators and Evaluation ⭐⭐

Precedence (high → low): postfix `x++ x--` → unary `++x --x + - ! ~ (cast)` → `* / %` → `+ -` → `<< >> >>>` → `< > <= >= instanceof` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` → assignment `= += -= …` (right-associative).

- Operands are evaluated **left to right**.
- `x = 5; x = x++ + ++x;` → 5 + 7 = **12**. `y = 5; y = y++;` → **5** (the increment is lost).
- `&&`, `||` short-circuit; `&`, `|` on booleans evaluate both sides.
- `>>` = arithmetic (sign-extending) shift: `-7 >> 1` = **−4**. `>>>` = unsigned shift: `-7 >>> 28` = **15**. Shift distance is taken mod 32 for int (mod 64 for long).
- String concatenation is left-to-right: `1 + 2 + "3" + 4 + 5` → **"3345"**. `"" + 'a' + 'b'` → "ab" but `'a' + 'b'` → 195.
- `null + "x"` → **"nullx"** (no NPE in concatenation).
- **Ternary numeric promotion** ⚠️: `true ? 1 : 2.0` prints **1.0**; even `Object o = true ? Integer.valueOf(1) : Double.valueOf(2);` prints **1.0**. `true ? 'a' : 0` prints **a** (int constant fits in char → type char).
- `instanceof` returns false for `null` (no exception).
- `==` on objects compares **references**; use `.equals()` for content.

---

## 4. Control Flow

- `if/else`, `while`, `do-while` (runs at least once), `for`, enhanced `for (T x : iterable)` (no index; can't modify the collection structure inside).
- `break` exits the loop/switch; `continue` skips to next iteration; **labeled** `break outer;` / `continue outer;` for nested loops.
- Unreachable code after `return`/`break`/`while(true)` without break → **compile error**. `while (false) {…}` → compile error (unreachable), but `if (false) {…}` compiles.
- Classic `switch`: works on byte, short, char, int (and wrappers), **String** (7+), **enum**. Not on long, float, double, boolean. Cases fall through without `break` ⚠️. `switch` on a null String → **NullPointerException**.
- **Switch expressions (Java 14, standard)** ⭐:
```java
String r = switch (day) {
    case 1, 7 -> "weekend";           // multiple labels, no fall-through
    default -> { yield "weekday"; }   // block needs yield
};
```
  Must be exhaustive (usually needs `default`). Pattern matching in switch is a preview in 17 (final in 21).

---

## 5. Strings ⭐⭐⭐

- `String` is **immutable** and `final`; every "change" makes a new object. Literals live in the **String pool** (in the heap since Java 7).
- `"hi" == "hi"` → true (same pooled literal). `new String("hi")` creates a new object → `==` false; `.intern()` returns the pooled one. Compile-time constants are folded: `"h" + "i" == "hi"` is **true**, but `h + "i"` with a variable `h` is **false** (created at runtime).
- `new String("hi")` creates up to **2 objects** (pool literal if not present + heap object).
- String vs StringBuilder vs StringBuffer:

| | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | No | Yes | Yes |
| Thread-safe | Yes (immutable) | No | Yes (synchronized) |
| Speed | Slow for repeated concat | Fastest | Slower than Builder |
| Since | 1.0 | 1.5 | 1.0 |
- ⚠️ `s += x` inside a loop is O(n²) overall → use StringBuilder.
- `StringBuilder` doesn't override `equals()` (reference comparison) → compare via `sb.toString().equals(...)` or `sb.compareTo(...)` (11+).

**String methods** (most used):
| Method | Example / note |
|---|---|
| `length()` | method for String, **field** `length` for arrays, `size()` for collections ⚠️ |
| `charAt(i)` | `StringIndexOutOfBoundsException` if out of range |
| `substring(b)`, `substring(b, e)` | end exclusive: `"hello".substring(1,3)` = "el" |
| `indexOf(x)`, `indexOf(x, from)`, `lastIndexOf(x)` | −1 if absent |
| `contains`, `startsWith`, `endsWith` | |
| `equals`, `equalsIgnoreCase`, `compareTo`, `compareToIgnoreCase` | compareTo: char difference, or length difference if one is a prefix: `"abc".compareTo("abd")` = −1, `"apple".compareTo("app")` = 2 |
| `toUpperCase`, `toLowerCase` | |
| `trim()` (ASCII ≤ space), `strip()`, `stripLeading`, `stripTrailing` (11, Unicode-aware) | |
| `isEmpty()` (length 0), `isBlank()` (11; only whitespace) | |
| `replace(char/CharSequence, …)` (all, literal), `replaceAll(regex, …)`, `replaceFirst` | |
| `split(regex)`, `split(regex, limit)` | ⚠️ trailing empty strings are removed: `"a,b,,c,,".split(",")` has length **4**; `split(".")` needs `"\\."` |
| `toCharArray()`, `chars()` (IntStream) | |
| `String.valueOf(x)`, `Integer.toString(x)`, `"" + x` | number → String |
| `String.join(",", list)`, `String.format(...)`, `"%d".formatted(5)` (15) | |
| `repeat(n)` (11), `lines()` (11), `indent(n)` (12), `strip*` (11) | |
| `matches(regex)` | whole-string match |

**StringBuilder methods**: `append`, `insert(i, x)`, `delete(s, e)`, `deleteCharAt(i)`, `reverse()`, `setCharAt(i, c)`, `charAt`, `length`, `indexOf`, `replace(s, e, str)`, `toString()`.

- **Text blocks** (Java 15): `"""` + newline … `"""`; incidental indentation is stripped; useful for SQL/JSON.

---

## 6. Arrays ⭐⭐

- `int[] a = new int[5];` (defaults 0), `int[] a = {1, 2, 3};`, `int a[]` also legal. Size fixed; `a.length` (field).
- `int[] a, b;` → both arrays; `int a[], b;` → a is array, b is int ⚠️.
- 2D: `int[][] m = new int[3][4];` jagged: `new int[3][]` (rows are `null` until created).
- `ArrayIndexOutOfBoundsException`, `NegativeArraySizeException`. Arrays are objects; `==` compares references; `a.equals(b)` is also reference equality → use `Arrays.equals` / `Arrays.deepEquals`.
- Printing `int[]` gives something like `[I@1b6d3586`; use `Arrays.toString` / `Arrays.deepToString`. ⚠️ Exception: `System.out.println(charArray)` prints the characters (overload for `char[]`).

`java.util.Arrays`:
| Method | Note |
|---|---|
| `sort(a)`, `sort(a, from, to)`, `sort(T[], comparator)` | primitives: **dual-pivot quicksort** (not stable, O(n log n) avg); objects: **TimSort** (stable, O(n log n)) |
| `binarySearch(a, key)` | array must be sorted; returns `-(insertionPoint) - 1` if absent |
| `fill(a, v)`, `copyOf(a, n)`, `copyOfRange(a, f, t)` | |
| `equals`, `deepEquals`, `toString`, `deepToString`, `hashCode` | |
| `asList(...)` | ⚠️ fixed-size list **backed by the array**: `set` works, `add/remove` → `UnsupportedOperationException` |
| `stream(a)` | `Arrays.stream(a).sum()`, `.max().getAsInt()` |
- ⚠️ `Arrays.asList(intArray)` gives a `List<int[]>` of size **1** (primitives don't box). Use `Arrays.stream(a).boxed().toList()`.
- Sorting `int[]` descending: box to `Integer[]` then `Arrays.sort(arr, Collections.reverseOrder())`, or sort and reverse.
- `System.arraycopy(src, srcPos, dst, dstPos, len)`; `a.clone()` (shallow for 2D).

---

## 7. OOP ⭐⭐⭐

### 7.1 Four pillars
**Encapsulation** (private fields + getters/setters), **Inheritance** (`extends`, IS-A), **Polymorphism** (overloading = compile-time/static; overriding = runtime/dynamic dispatch), **Abstraction** (abstract classes, interfaces).

### 7.2 Access modifiers ⭐⭐
| Modifier | Same class | Same package | Subclass (other package) | Everywhere |
|---|---|---|---|---|
| private | ✔ | ✘ | ✘ | ✘ |
| default (none) | ✔ | ✔ | ✘ | ✘ |
| protected | ✔ | ✔ | ✔ (via inheritance) | ✘ |
| public | ✔ | ✔ | ✔ | ✔ |
- Top-level classes can only be `public` or default.

### 7.3 Constructors
- Same name as the class, no return type (`void Main()` is a **method**, not a constructor ⚠️).
- If you write no constructor, the compiler adds a no-arg default one; if you write any constructor, it doesn't.
- First statement is `this(...)` or `super(...)` (can't have both); if absent, the compiler inserts `super()` → compile error if the parent has no no-arg constructor ⚠️.
- Constructors are not inherited and can't be `static`, `final`, or `abstract`. They can be `private` (singleton, factory).
- **Initialization order** ⭐: static blocks & static fields (once, when the class loads, parent before child) → for each `new`: parent instance blocks/fields → parent constructor → child instance blocks/fields → child constructor.

### 7.4 Overloading vs overriding ⭐⭐⭐
| | Overloading | Overriding |
|---|---|---|
| Where | Same class (or inherited) | Subclass |
| Signature | **Different parameter list** (return type alone isn't enough) | **Same** signature |
| Return type | Anything | Same or **covariant** (subtype) |
| Access | Anything | Same or **wider** (can't reduce) |
| Exceptions | Anything | May not throw **new/broader checked** exceptions |
| Binding | Compile time | Runtime (dynamic dispatch) |
| static / private / final methods | Can be overloaded | **Cannot** be overridden (static → hidden; private → not inherited; final → error) |

- ⚠️ **Fields and static methods are not polymorphic**: with `P p = new C();`, `p.m()` → **C's** method, but `p.name` → **P's** field and `p.s()` (static) → **P's** version (verified output: `C P P`).
- Overload resolution order: exact match → widening → boxing → varargs. `w(5)` with `w(long)` and `w(Integer)` picks **long** (widening beats boxing). `o(null)` with `o(Object)` and `o(String)` picks **String** (most specific); with two unrelated types (`String`, `Integer`) → ambiguous compile error.
- `super.method()` calls the parent's version; `super.super` doesn't exist.
- `@Override` makes the compiler check that you really override.

### 7.5 abstract, interface, final, static ⭐⭐
| | Abstract class | Interface |
|---|---|---|
| Methods | abstract + concrete | abstract (implicitly `public abstract`), `default` (8), `static` (8), `private` (9) |
| Fields | any | implicitly `public static final` constants |
| Constructors | yes (called via super) | no |
| Inheritance | single `extends` | a class can `implements` many; an interface can `extends` many interfaces |
| State | yes | no instance state |
- Abstract class can't be instantiated but can have constructors; a class with an abstract method must be abstract. `abstract` can't combine with `final`, `private`, or `static` (on methods).
- Diamond problem: Java forbids multiple class inheritance. If two interfaces give the same default method, the class **must override** it (can call `A.super.m()`).
- `final`: variable → constant (assign once; blank finals set in constructor); method → can't be overridden; class → can't be extended (`String`, wrappers, `Math`). A `final` reference can still have its object mutated.
- `static`: belongs to the class; static methods can't use `this`/`super` or instance members directly; static nested class doesn't need an outer instance.
- **Functional interface** = exactly one abstract method (`@FunctionalInterface`).
- Marker interfaces: `Serializable`, `Cloneable`, `RandomAccess`.

### 7.6 Nested classes
Static nested, inner (member; needs `outer.new Inner()`), local (inside method), anonymous (`new Interface() {...}`). Local/anonymous classes and lambdas can only capture **effectively final** local variables.

### 7.7 `Object` class methods ⭐
`equals`, `hashCode`, `toString`, `getClass`, `clone` (protected), `finalize` (deprecated since 9), `wait`, `notify`, `notifyAll`.
- **equals–hashCode contract**: equal objects must have equal hash codes (unequal objects may collide). Override both, or HashMap/HashSet break ⭐.
- Default `toString()` = `ClassName@hexHashCode`.
- `clone()` needs `Cloneable` (else `CloneNotSupportedException`); default is a shallow copy.

---

## 8. Modern Java Features (8 → 17) ⭐⭐

| Version | Feature |
|---|---|
| 8 | Lambdas, functional interfaces, Streams, `Optional`, default/static interface methods, method references, new Date-Time API (`java.time`) |
| 9 | Modules (JPMS), `List.of/Set.of/Map.of`, private interface methods, JShell |
| 10 | `var` |
| 11 (LTS) | `String` methods (`isBlank`, `strip`, `repeat`, `lines`), `Files.readString/writeString`, run single file `java X.java`, HTTP Client |
| 14 | Switch expressions (final), helpful NullPointerExceptions |
| 15 | Text blocks |
| 16 | **Records** (final), **pattern matching for instanceof** (final), `Stream.toList()` |
| 17 (LTS) | **Sealed classes** (final), pattern matching for switch (preview), strong encapsulation of JDK internals |

- **Record**: `record Point(int x, int y) {}` → final class, private final fields, canonical constructor, accessors `x()`/`y()` (not `getX`), `equals/hashCode/toString` auto (`Point[x=1, y=2]`). Can add methods, static fields, compact constructor for validation. Can't extend other classes (implicitly extends `Record`), can implement interfaces; no instance fields beyond components.
- **Pattern matching instanceof**: `if (o instanceof String s && s.length() > 2) { s.toUpperCase(); }`.
- **Sealed classes**: `sealed interface Shape permits Circle, Square {}`; permitted subclasses must be `final`, `sealed`, or `non-sealed`.
- `List.of(...)`, `Set.of`, `Map.of` are **immutable** (set/add → `UnsupportedOperationException`) and **reject nulls**. `Set.of`/`Map.of` throw on duplicates. `Collections.unmodifiableList(x)` is only a read-only view.

---

## 9. Exceptions ⭐⭐⭐

```
Throwable
├── Error (OutOfMemoryError, StackOverflowError, VirtualMachineError)  — don't catch
└── Exception
    ├── checked: IOException, FileNotFoundException, SQLException, ClassNotFoundException, InterruptedException, CloneNotSupportedException
    └── RuntimeException (unchecked): NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException,
        StringIndexOutOfBoundsException, ClassCastException, IllegalArgumentException, NumberFormatException,
        IllegalStateException, ConcurrentModificationException, UnsupportedOperationException, InputMismatchException
```
- **Checked** = must be caught or declared with `throws` (compile-time). **Unchecked** = RuntimeException and Error subclasses.
- `throw` = throws one exception object; `throws` = declares in the method signature.
- Catch order: subclass before superclass, else **compile error** (unreachable catch).
- Multi-catch: `catch (IOException | SQLException e)` — types can't be related by inheritance; `e` is effectively final.
- **finally** always runs (except `System.exit()` / JVM crash). ⚠️ A `return` in finally **overrides** the try's return: `try { return 1; } finally { return 2; }` → **2**. But changing a local in finally doesn't change an already-evaluated return value: returns **1** in `int x = 1; try { return x; } finally { x = 5; }`.
- `try` must have at least one `catch` or `finally` (or be try-with-resources).
- **try-with-resources** (7): `try (BufferedReader br = new BufferedReader(...)) {…}` auto-closes `AutoCloseable` resources in **reverse order**; exceptions from close are added as suppressed.
- Custom exception: `class MyEx extends Exception` (checked) or `extends RuntimeException` (unchecked).
- `NumberFormatException`: `Integer.parseInt("12a")`. `InputMismatchException`: Scanner `nextInt()` on non-int input.
- `StackOverflowError` from deep/infinite recursion (an **Error**, not an Exception).
- `final` vs `finally` vs `finalize`: modifier / block that always runs / deprecated GC hook.

---

## 10. Wrapper Classes and Autoboxing ⭐⭐⭐

- byte→Byte, short→Short, int→**Integer**, long→Long, float→Float, double→Double, char→**Character**, boolean→Boolean. All immutable and final.
- Autoboxing (`Integer x = 5;`) and unboxing (`int y = x;`) since Java 5.
- ⚠️ **Integer cache −128 to 127**: `Integer a = 127, b = 127; a == b` → **true**; with 128 → **false**. Always use `.equals()` (or `intValue()`). Same caching for Byte, Short, Long, Character (0–127), Boolean.
- ⚠️ Unboxing `null` → **NullPointerException** (`Integer n = null; int z = n;`), e.g. `map.get(missingKey) + 1`.
- ⚠️ `list.remove(1)` on `List<Integer>` removes **index 1**; `list.remove(Integer.valueOf(1))` removes the **value** 1.
- `Integer.valueOf("12")` → Integer (cached); `Integer.parseInt("12")` → int. `new Integer(5)` is deprecated.
- Comparing in comparators: use `Integer.compare(a, b)` instead of `a - b` (overflow risk ⚠️).

---

## 11. Collections Framework ⭐⭐⭐

```
Iterable → Collection
   ├── List: ArrayList, LinkedList, Vector (→ Stack)
   ├── Set: HashSet, LinkedHashSet, TreeSet (SortedSet/NavigableSet)
   └── Queue: PriorityQueue, ArrayDeque, LinkedList (Deque)
Map (NOT a Collection): HashMap, LinkedHashMap, TreeMap, Hashtable, ConcurrentHashMap
```

| Class | Ordering | Duplicates | Nulls | Thread-safe | Key ops |
|---|---|---|---|---|---|
| ArrayList | insertion | yes | yes | no | get O(1), add end amortized O(1), insert/remove middle O(n) |
| LinkedList | insertion | yes | yes | no | add/remove at ends O(1), get(i) O(n) |
| Vector / Stack | insertion | yes | yes | yes (legacy, slow) | prefer ArrayList / ArrayDeque |
| HashSet | none | no | one null | no | O(1) avg |
| LinkedHashSet | insertion | no | one null | no | O(1) avg |
| TreeSet | sorted | no | **no null** (NPE) | no | O(log n) (red-black tree) |
| HashMap | none | unique keys | **one null key**, many null values | no | O(1) avg |
| LinkedHashMap | insertion (or access order → LRU cache) | | yes | no | O(1) avg |
| TreeMap | sorted keys | | **no null key** | no | O(log n) |
| Hashtable | none | | **no nulls at all** | yes (legacy) | |
| ConcurrentHashMap | none | | **no nulls** | yes (fine-grained) | |
| PriorityQueue | heap order (**min-heap** by default) | yes | no null | no | offer/poll O(log n), peek O(1) |
| ArrayDeque | insertion | yes | **no null** | no | O(1) ends; best stack & queue |

- **HashMap internals** ⭐: array of buckets, index from `hash(key) & (n−1)`; default capacity 16, load factor **0.75** → resize (double) when size > 12; collisions chained in a linked list, converted to a **red-black tree when a bucket has > 8 entries** (and table ≥ 64) since Java 8 → worst case O(log n). Iteration order is not guaranteed.
- ⚠️ **ConcurrentModificationException**: modifying a collection while iterating with for-each (fail-fast iterator). Use `iterator.remove()`, `list.removeIf(...)`, or iterate a copy. (Removing the second-to-last element happens to not throw because the loop ends early — still a bug.)
- **Comparable** (`compareTo`, natural order, in the class itself, `java.lang`) vs **Comparator** (`compare`, external, many orders, `java.util`). `Comparator.comparing(Person::age).thenComparing(Person::name).reversed()`.
- Max-heap: `new PriorityQueue<>(Collections.reverseOrder())` or `(a, b) -> b - a` (beware overflow → `Integer.compare(b, a)`).
- ⚠️ `PriorityQueue` iteration / `toString()` is **not sorted**; only `poll()` gives order.
- Stack: use `Deque<Integer> st = new ArrayDeque<>(); st.push(x); st.pop(); st.peek();`. Queue: `offer(x)`, `poll()`, `peek()` (return null/false) vs `add`, `remove`, `element` (throw exceptions).

**Most-used methods**
- List: `add(e)`, `add(i, e)`, `get(i)`, `set(i, e)`, `remove(i | obj)`, `size()`, `isEmpty()`, `contains(o)`, `indexOf(o)`, `subList(a, b)`, `sort(cmp)`, `removeIf(pred)`, `toArray()`, `Collections.sort/reverse/max/min/swap/frequency/shuffle/nCopies/unmodifiableList/synchronizedList`.
- Map: `put`, `get`, `getOrDefault(k, d)`, `containsKey`, `containsValue`, `remove`, `putIfAbsent`, `merge(k, 1, Integer::sum)` (frequency count ⭐), `computeIfAbsent(k, x -> new ArrayList<>()).add(v)` (grouping ⭐), `keySet()`, `values()`, `entrySet()` (`for (Map.Entry<K,V> e : map.entrySet()) e.getKey()/getValue()`).
- TreeMap/TreeSet: `firstKey/lastKey`, `floorKey(x)` (≤ x), `ceilingKey(x)` (≥ x), `lowerKey` (<), `higherKey` (>), `headMap/tailMap/subMap`, `pollFirst/pollLast`, `first()/last()`, `floor/ceiling`.
- Deque: `offerFirst/offerLast/pollFirst/pollLast/peekFirst/peekLast`.
- `Iterator`: `hasNext()`, `next()`, `remove()`. `ListIterator` adds backward traversal and `set/add`.

---

## 12. Generics ⭐

- Compile-time type safety; no casts. `List<String>`. Diamond `new ArrayList<>()` (7).
- **Type erasure**: generic type info removed at runtime → can't do `new T()`, `new T[n]`, `instanceof List<String>`, or overload `m(List<String>)` vs `m(List<Integer>)`.
- **No primitives** as type arguments (`List<int>` illegal → `List<Integer>`).
- Bounded: `<T extends Comparable<T>>` (`extends` is used for both classes and interfaces; multiple bounds `<T extends A & B>`).
- Wildcards: `<?>` unknown, `<? extends T>` (read/produce), `<? super T>` (write/consume). **PECS**: Producer Extends, Consumer Super.
- ⚠️ `List<Integer>` is **not** a subtype of `List<Number>` (generics are invariant), while `Integer[]` **is** a subtype of `Number[]` (arrays are covariant → possible `ArrayStoreException`).

---

## 13. Lambdas, Functional Interfaces, Streams ⭐⭐

- Lambda: `(a, b) -> a + b`; only for functional interfaces; captures effectively final locals. Method references: `String::length`, `System.out::println`, `ArrayList::new`.
| Interface (java.util.function) | Method | Shape |
|---|---|---|
| `Predicate<T>` | `test` | T → boolean |
| `Function<T,R>` | `apply` | T → R |
| `Consumer<T>` | `accept` | T → void |
| `Supplier<T>` | `get` | () → T |
| `UnaryOperator<T>` / `BinaryOperator<T>` | `apply` | T → T / (T,T) → T |
| `BiFunction<T,U,R>` | `apply` | (T,U) → R |
| `Runnable` / `Callable<V>` | `run` / `call` | () → void / () → V (can throw) |
| `Comparator<T>` | `compare` | (T,T) → int |

- **Streams**: source → **intermediate** ops (lazy: `filter`, `map`, `flatMap`, `distinct`, `sorted`, `limit`, `skip`, `peek`, `mapToInt`, `boxed`) → **terminal** op (eager: `forEach`, `collect`, `reduce`, `count`, `min`, `max`, `sum`, `average`, `anyMatch/allMatch/noneMatch`, `findFirst/findAny`, `toList()` (16, unmodifiable), `toArray`).
- ⚠️ Nothing runs without a terminal op. A stream can be consumed **once** (`IllegalStateException` on reuse). Streams don't modify the source.
- Collectors: `toList()`, `toSet()`, `toMap(k, v)` (duplicate keys → `IllegalStateException` unless merge fn given), `groupingBy(f)`, `groupingBy(f, counting())`, `partitioningBy(pred)`, `joining(", ")`, `summingInt`, `averagingInt`.
```java
Map<Character, Long> freq = s.chars().mapToObj(c -> (char) c)
        .collect(Collectors.groupingBy(c -> c, Collectors.counting()));
int sum = Arrays.stream(arr).sum();
List<Integer> evens = list.stream().filter(x -> x % 2 == 0).map(x -> x * x).toList();
```
- **Optional**: `Optional.of(x)` (NPE on null), `ofNullable`, `empty`, `isPresent`, `isEmpty` (11), `orElse`, `orElseGet`, `orElseThrow`, `map`, `ifPresent`. `orElse` always evaluates its argument; `orElseGet` is lazy.

---

## 14. Input / Output ⭐⭐⭐

### 14.1 Scanner (`java.util.Scanner`) — simple but slow
```java
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();        // nextLong, nextDouble, nextBoolean
String word = sc.next();     // one token (stops at whitespace)
String line = sc.nextLine(); // rest of the line
while (sc.hasNextInt()) { ... }  // hasNext, hasNextLine
sc.close();
```
- ⚠️⭐ **nextInt() then nextLine() trap**: `nextInt()` leaves the newline in the buffer, so the following `nextLine()` returns **""**. Fix: call an extra `sc.nextLine()` after `nextInt()`, or read everything with `nextLine()` and `Integer.parseInt(line.trim())`.
- There is **no `nextChar()`** → use `sc.next().charAt(0)`.
- Wrong type → `InputMismatchException`; nothing left → `NoSuchElementException`.
- Scanner is slow for ~10⁵+ numbers (regex parsing) → use BufferedReader in coding rounds.

### 14.2 BufferedReader (fast) ⭐
```java
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
int n = Integer.parseInt(br.readLine().trim());       // readLine returns null at EOF
String[] parts = br.readLine().trim().split("\\s+");
int[] a = new int[n];
for (int i = 0; i < n; i++) a[i] = Integer.parseInt(parts[i]);
```
- `readLine()` throws checked `IOException` → `main(...) throws IOException`.
- Tokenizing: `StringTokenizer st = new StringTokenizer(br.readLine()); st.nextToken(); st.hasMoreTokens();` (faster than split).

### 14.3 Competitive-programming I/O template ⭐
```java
import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st;
    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }
    static int nextInt() throws IOException { return Integer.parseInt(next()); }
    static long nextLong() throws IOException { return Long.parseLong(next()); }

    public static void main(String[] args) throws IOException {
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        int t = nextInt();
        while (t-- > 0) {
            int n = nextInt();
            long sum = 0;
            for (int i = 0; i < n; i++) sum += nextInt();
            out.println(sum);
        }
        out.flush();   // ⚠️ forget this and nothing prints
    }
}
```
- On platforms like HackerRank/HackerEarth the class is usually `Main` or `Solution` and must be `public` (check the stub). Don't put it in a package.
- Many `System.out.println` calls are slow → collect in a `StringBuilder` or use `PrintWriter`, print once.
- Reading till EOF: `String line; while ((line = br.readLine()) != null) {...}` or `while (sc.hasNext())`.

### 14.4 Output formatting
- `System.out.print` (no newline), `println`, `printf(format, args)` / `String.format`.
- Formats (verified): `String.format("%.2f|%5d|%-5s|%05d|%x", 3.14159, 42, "ab", 42, 255)` → `3.14|   42|ab   |00042|ff`. Others: `%d` int, `%f` (6 decimals default), `%e`, `%s`, `%c`, `%b`, `%n` newline, `%%` literal %, `%,d` thousands separators, `%10.3f` width + precision.
- `System.err` = error stream (unbuffered). `System.out.println(null)` doesn't compile (ambiguous); `println((String) null)` prints "null".

### 14.5 Files
```java
List<String> lines = Files.readAllLines(Path.of("in.txt"));        // NIO (Path.of since 11)
String all = Files.readString(Path.of("in.txt"));                   // 11
Files.writeString(Path.of("out.txt"), "hello");
try (BufferedReader r = new BufferedReader(new FileReader("in.txt"));
     BufferedWriter w = new BufferedWriter(new FileWriter("out.txt", true))) {   // true = append
    String line;
    while ((line = r.readLine()) != null) { w.write(line); w.newLine(); }
}
```
- Byte streams (`InputStream/OutputStream`, `FileInputStream`) for binary data; character streams (`Reader/Writer`) for text.
- Serialization: class implements `Serializable`; `ObjectOutputStream.writeObject` / `ObjectInputStream.readObject`; `transient` and `static` fields are **not** serialized; `serialVersionUID` for versioning.

---

## 15. Multithreading ⭐⭐

- Create: `extends Thread` (override `run`) or `implements Runnable` (preferred; can still extend another class) or `Callable` + `ExecutorService` (returns `Future`).
- ⚠️ `t.start()` creates a new thread that calls `run()`; calling `t.run()` directly just runs on the **current** thread. Calling `start()` twice → `IllegalThreadStateException`.
- States (`Thread.State`): NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
- `sleep(ms)` (static, keeps locks) vs `wait()` (must hold the monitor inside `synchronized`, **releases** the lock, woken by `notify/notifyAll`; else `IllegalMonitorStateException`). `join()` waits for a thread to finish. `yield()` hints to the scheduler.
- `synchronized` method/block = intrinsic lock (reentrant). Static synchronized locks the Class object.
- `volatile` = visibility guarantee (reads see latest write), **not** atomicity (`count++` is still unsafe) → use `AtomicInteger` or locks.
- Priorities 1–10 (default 5); daemon threads (`setDaemon(true)` before start) don't keep the JVM alive.
- `ExecutorService ex = Executors.newFixedThreadPool(4); ex.submit(task); ex.shutdown();`. `ReentrantLock`, `CountDownLatch`, `ConcurrentHashMap`, `CopyOnWriteArrayList`.
- Deadlock: threads waiting on each other's locks (avoid by consistent lock ordering).

---

## 16. JVM Memory, GC, Misc ⭐

- **Heap**: objects, arrays, String pool (shared by all threads; GC-managed). **Stack**: one per thread; frames with local primitives and references; `StackOverflowError`. **Metaspace** (replaced PermGen in Java 8): class metadata. Also PC registers, native method stack.
- **Garbage collection**: automatic; objects unreachable from GC roots are eligible. `System.gc()` is only a request. Generational (young/Eden + survivor, old). Default collector: **G1** (since Java 9); also ZGC, Shenandoah, Parallel, Serial. Memory leaks still possible (e.g., static collections holding references).
- `this` = current object; `super` = parent part. `instanceof` checks type. `transient` = skip in serialization. `native` = implemented in C/C++ via JNI. `strictfp` is redundant since 17. `assert` (disabled by default; enable with `-ea`).
- Packages: `package a.b;` must be the first statement; `import a.b.*;` imports classes, not sub-packages. `java.lang` is auto-imported. `import static java.lang.Math.*;`.
- Singleton (private constructor + static instance), immutability recipe (final class, private final fields, no setters, defensive copies).
- `hashCode()` of String is cached; `String` is final for security, pool sharing, and hash caching.

---

## 17. Useful Methods Cheat Sheet ⭐⭐

- **Math**: `max`, `min`, `abs`, `pow(a, b)` (returns double ⚠️), `sqrt`, `cbrt`, `ceil`, `floor` (double), `round` (long for double: `round(2.5)` = 3, `round(-2.5)` = **−2**, `round(-2.6)` = −3; rounds half **up** toward +∞), `random()` [0, 1), `floorMod`, `floorDiv`, `addExact`, `multiplyExact`, `hypot`, `log`, `log10`, `exp`.
- **Integer**: `MAX_VALUE`, `MIN_VALUE`, `parseInt(s)`, `parseInt(s, radix)` (`parseInt("1010", 2)` = 10), `valueOf`, `toString(n, radix)`, `toBinaryString(10)` = "1010", `toHexString(255)` = "ff", `toOctalString`, `bitCount(7)` = 3, `reverse`, `highestOneBit`, `numberOfTrailingZeros`, `compare(a, b)`, `signum`, `sum`, `max`. Same for `Long`.
- **Character**: `isDigit`, `isLetter`, `isLetterOrDigit` (`'_'` → false), `isAlphabetic`, `isUpperCase`, `isLowerCase`, `isWhitespace`, `toUpperCase`, `toLowerCase`, `getNumericValue('7')` = 7 (or `c - '0'`), `(char) ('a' + i)` for the i-th letter.
- **Collections**: `sort(list)`, `sort(list, cmp)`, `reverse`, `shuffle`, `max`, `min`, `frequency(c, x)`, `swap(list, i, j)`, `nCopies(n, x)`, `emptyList()`, `reverseOrder()`, `binarySearch`, `fill`, `addAll(c, ...)`.
- **System**: `currentTimeMillis()`, `nanoTime()`, `arraycopy`, `exit(0)`, `getProperty`, `lineSeparator()`.
- Conversions: `int → String`: `String.valueOf(n)`; `String → int`: `Integer.parseInt(s)`; `char → int digit`: `c - '0'`; `int digit → char`: `(char) (d + '0')`; `char[] → String`: `new String(arr)` / `String.valueOf(arr)`; `List<Integer> → int[]`: `list.stream().mapToInt(Integer::intValue).toArray()`; `int[] → List<Integer>`: `Arrays.stream(a).boxed().toList()`.

---

## 18. Output-Prediction Traps (all compiled & run) ⭐⭐⭐

| Code | Output |
|---|---|
| `System.out.println(1 + 2 + "3" + 4 + 5);` | `3345` |
| `Integer a=127,b=127; a==b` / with 128 | `true` / `false` |
| `"hi" == "hi"`; `"hi" == new String("hi")`; `== .intern()` | `true`, `false`, `true` |
| `String h="h"; (h+"i") == "hi"`; `("h"+"i") == "hi"` | `false`; `true` |
| `int x=5; x = x++ + ++x;` | `12` |
| `int y=5; y = y++;` | `5` |
| `'A' + 1`; `(char)('A'+1)`; `'a' + 'b'`; `"" + 'a' + 'b'` | `66`, `B`, `195`, `ab` |
| `10/3, 10%3, -10%3, 10%-3, -10/3` | `3 1 -1 1 -3` |
| `0.1 + 0.2 == 0.3` | `false` |
| `Math.round(2.5)`, `Math.round(-2.5)`, `Math.round(-2.6)` | `3 -2 -3` |
| `try { return 1; } finally { return 2; }` | `2` |
| `int x=1; try { return x; } finally { x = 5; }` | `1` |
| `List l = [10,20,30]; l.remove(1);` | `[10, 30]` |
| `Arrays.asList(1,2).add(3)` | `UnsupportedOperationException` |
| `Arrays.asList(new int[]{3,1,2}).size()` | `1` |
| `Integer.MAX_VALUE + 1` | `-2147483648` |
| `Math.abs(Integer.MIN_VALUE)` | `-2147483648` |
| `-7 >> 1`; `-7 >>> 28`; `-7 / 2` | `-4`, `15`, `-3` |
| `5 / 0.0`, `0.0 / 0.0`, `NaN == NaN` | `Infinity NaN false` |
| `5 / 0` | `ArithmeticException` |
| `P p = new C(); p.m(), p.name, p.staticM()` | `C P P` |
| `o(null)` with `o(Object)` & `o(String)` | `String` |
| `w(5)` with `w(long)` & `w(Integer)` | `long` |
| `true ? 'a' : 0`; `true ? 1 : 2.0` | `a`; `1.0` |
| `byte b = 10; b += 300;` | `54` |
| `(byte)200, (int)3.99, (int)-3.99, (int)'a'` | `-56 3 -3 97` |
| `"abc".compareTo("abd")`, `"b".compareTo("a")`, `"apple".compareTo("app")` | `-1 1 2` |
| `"a,b,,c,,".split(",").length` | `4` |
| `"Hello".charAt(1) + "Hello".indexOf('l') + "" + "Hello".lastIndexOf("l")` | `1033` (101 + 2 = 103, then "3") |
| `HashMap.put(null, 1); get(null)` | `1` |
| `TreeMap.put(null, 1)` | `NullPointerException` |
| `PriorityQueue of 5,1,3 → poll()` | `1` |
| for-each over [1,2,3] removing 1 | `ConcurrentModificationException` |
| `1 << 31` vs `1L << 31` | `-2147483648` vs `2147483648` |
| `char c='a'; c += 1;` / `int i = 'a' + 1;` | `b` / `98` |
| `String s = null; s + "x"` | `nullx` |
| `new int[3][]` → `jag[0]` | `null` |
| `double d = 10 / 4;` | `2.0` |
| `Integer n = null; int z = n;` | `NullPointerException` |
| `char[] ca = {'a','b'}; System.out.println(ca);` | `ab` |
| `Scanner`: `nextInt()` then `nextLine()` | `""` (empty line) |
