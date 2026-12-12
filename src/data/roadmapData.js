import { VIDEO_SOLUTIONS } from "./videoSolutions";
const phaseInfo = [
  ["Programming Fundamentals", 1, 5],
  ["Arrays", 6, 17],
  ["Strings", 18, 22],
  ["Linked Lists", 23, 27],
  ["Stack and Queue", 28, 32],
  ["Recursion and Backtracking", 33, 37],
  ["Binary Search", 38, 42],
  ["Trees", 43, 46],
  ["Graphs", 47, 50],
];

const topics = [
  "Pattern printing",
  "Prime numbers and conditions",
  "Reverse a number",
  "Functions and factorial",
  "Fibonacci sequence",
  "Array traversal",
  "Second largest element",
  "Frequency counting",
  "Two Sum",
  "Two pointers",
  "Remove duplicates",
  "Sliding window basics",
  "Prefix sum",
  "Kadane's algorithm",
  "Sorting and intervals",
  "Matrix traversal",
  "Spiral matrix",
  "Stock profit",
  "Array revision",
  "String basics",
  "Palindrome strings",
  "Anagram and frequency",
  "String two pointers",
  "String sliding window",
  "Linked-list fundamentals",
  "Reverse linked list",
  "Fast and slow pointers",
  "Remove/manipulate nodes",
  "Merge linked lists",
  "Stack and parentheses",
  "Monotonic stack",
  "Stack applications",
  "Queue fundamentals",
  "Queue and BFS intro",
  "Recursion basics",
  "Recursion on arrays",
  "Subsequences",
  "Backtracking permutations",
  "Backtracking constraints",
  "Binary search basics",
  "Lower and upper bounds",
  "Rotated sorted arrays",
  "Binary search on answer",
  "Binary search revision",
  "Build and represent trees",
  "Tree traversals",
  "Tree properties",
  "Tree applications",
  "Graph representation",
  "Breadth-first search",
];

const problems = [
  "Print a triangle pattern",
  "Check whether a number is prime",
  "Reverse digits of a number",
  "Calculate factorial",
  "Print first N Fibonacci numbers",
  "Find largest array element",
  "Find second-largest distinct value",
  "Count element frequencies",
  "Find two values that add to target",
  "Find target pair in sorted array",
  "Remove duplicates from sorted array",
  "Maximum sum of fixed-size window",
  "Range Sum Query",
  "Maximum Subarray",
  "Merge Intervals",
  "Search in a matrix",
  "Spiral Matrix",
  "Best Time to Buy and Sell Stock",
  "Product of Array Except Self",
  "Reverse String",
  "Valid Palindrome",
  "Valid Anagram",
  "Reverse Vowels of a String",
  "Longest Substring Without Repeating Characters",
  "Middle of Linked List",
  "Reverse Linked List",
  "Linked List Cycle",
  "Remove Nth Node From End",
  "Merge Two Sorted Lists",
  "Valid Parentheses",
  "Next Greater Element",
  "Min Stack",
  "Implement Queue",
  "Number of Recent Calls",
  "Power of Two",
  "Sum of Array Recursively",
  "Subsets",
  "Permutations",
  "Generate Parentheses",
  "Binary Search",
  "First and Last Position",
  "Search in Rotated Sorted Array",
  "Koko Eating Bananas",
  "Find Peak Element",
  "Maximum Depth of Binary Tree",
  "Inorder Traversal",
  "Same Tree",
  "Invert Binary Tree",
  "Find Center of Star Graph",
  "Number of Provinces",
  "Flood Fill",
];

// Direct links to the main daily problems
// GFG is used for basic programming questions.
// LeetCode is used for most DSA problems.

const problemUrls = [
  "https://www.geeksforgeeks.org/problems/triangle-pattern-1661718455/1",
  "https://www.geeksforgeeks.org/problems/prime-number2314/1",
  "https://www.geeksforgeeks.org/problems/reverse-digit0316/1",
  "https://www.geeksforgeeks.org/problems/factorial5739/1",
  "https://www.geeksforgeeks.org/problems/print-first-n-fibonacci-numbers/0",

  "https://www.geeksforgeeks.org/problems/largest-element-in-array4009/1",
  "https://www.geeksforgeeks.org/problems/second-largest3735/1",
  "https://leetcode.com/problems/majority-element/",
  "https://leetcode.com/problems/two-sum/",
  "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
  "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
  "https://leetcode.com/problems/maximum-average-subarray-i/",
  "https://leetcode.com/problems/range-sum-query-immutable/",
  "https://leetcode.com/problems/maximum-subarray/",
  "https://leetcode.com/problems/merge-intervals/",
  "https://leetcode.com/problems/search-a-2d-matrix/",
  "https://leetcode.com/problems/spiral-matrix/",
  "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
  "https://leetcode.com/problems/product-of-array-except-self/",

  "https://leetcode.com/problems/reverse-string/",
  "https://leetcode.com/problems/valid-palindrome/",
  "https://leetcode.com/problems/valid-anagram/",
  "https://leetcode.com/problems/reverse-vowels-of-a-string/",
  "https://leetcode.com/problems/longest-substring-without-repeating-characters/",

  "https://leetcode.com/problems/middle-of-the-linked-list/",
  "https://leetcode.com/problems/reverse-linked-list/",
  "https://leetcode.com/problems/linked-list-cycle/",
  "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  "https://leetcode.com/problems/merge-two-sorted-lists/",

  "https://leetcode.com/problems/valid-parentheses/",
  "https://leetcode.com/problems/next-greater-element-i/",
  "https://leetcode.com/problems/min-stack/",
  "https://leetcode.com/problems/implement-queue-using-stacks/",
  "https://leetcode.com/problems/number-of-recent-calls/",

  "https://leetcode.com/problems/power-of-two/",
  "https://www.geeksforgeeks.org/problems/sum-of-array-elements-using-recursion/1",
  "https://leetcode.com/problems/subsets/",
  "https://leetcode.com/problems/permutations/",
  "https://leetcode.com/problems/generate-parentheses/",

  "https://leetcode.com/problems/binary-search/",
  "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
  "https://leetcode.com/problems/search-in-rotated-sorted-array/",
  "https://leetcode.com/problems/koko-eating-bananas/",
  "https://leetcode.com/problems/find-peak-element/",

  "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  "https://leetcode.com/problems/binary-tree-inorder-traversal/",
  "https://leetcode.com/problems/same-tree/",
  "https://leetcode.com/problems/invert-binary-tree/",

  "https://leetcode.com/problems/find-center-of-star-graph/",
  "https://leetcode.com/problems/number-of-provinces/",
  "https://leetcode.com/problems/flood-fill/",
];

// Similar problem bank
// Each question has its own direct coding-platform URL.

const similarProblemSets = [
  // Day 1
  [
    [
      "Square Pattern",
      "https://www.geeksforgeeks.org/problems/square-pattern/1",
    ],
    [
       "Pyramid Pattern",
    "https://www.geeksforgeeks.org/dsa/program-to-print-full-pyramid-pattern-star-pattern/",
    ],
    [
      "Diamond Pattern",
      "https://www.geeksforgeeks.org/problems/pattern/1",
    ],
  ],

  // Day 2
  [
    ["Palindrome Number", "https://leetcode.com/problems/palindrome-number/"],
    ["Power of Three", "https://leetcode.com/problems/power-of-three/"],
    ["Add Digits", "https://leetcode.com/problems/add-digits/"],
  ],

  // Day 3
  [
    ["Reverse Integer", "https://leetcode.com/problems/reverse-integer/"],
    ["Palindrome Number", "https://leetcode.com/problems/palindrome-number/"],
    ["Add Digits", "https://leetcode.com/problems/add-digits/"],
  ],

  // Day 4
  [
    ["Fibonacci Number", "https://leetcode.com/problems/fibonacci-number/"],
    ["Climbing Stairs", "https://leetcode.com/problems/climbing-stairs/"],
    ["Pow(x, n)", "https://leetcode.com/problems/powx-n/"],
  ],

  // Day 5
  [
    ["Fibonacci Number", "https://leetcode.com/problems/fibonacci-number/"],
    ["Climbing Stairs", "https://leetcode.com/problems/climbing-stairs/"],
    [
      "N-th Fibonacci Number",
      "https://www.geeksforgeeks.org/problems/nth-fibonacci-number/1",
    ],
  ],

  // Day 6
  [
    [
      "Maximum and Minimum Element",
      "https://www.geeksforgeeks.org/problems/maximum-and-minimum-element-in-an-array/1",
    ],
    [
      "Third Maximum Number",
      "https://leetcode.com/problems/third-maximum-number/",
    ],
    [
      "Largest Number At Least Twice",
      "https://leetcode.com/problems/largest-number-at-least-twice-of-others/",
    ],
  ],

  // Day 7
  [
    [
      "Third Maximum Number",
      "https://leetcode.com/problems/third-maximum-number/",
    ],
    [
      "Largest Number At Least Twice",
      "https://leetcode.com/problems/largest-number-at-least-twice-of-others/",
    ],
    [
      "Maximum Product of Three Numbers",
      "https://leetcode.com/problems/maximum-product-of-three-numbers/",
    ],
  ],

  // Day 8
  [
    ["Majority Element", "https://leetcode.com/problems/majority-element/"],
    ["Single Number", "https://leetcode.com/problems/single-number/"],
    [
      "Top K Frequent Elements",
      "https://leetcode.com/problems/top-k-frequent-elements/",
    ],
  ],

  // Day 9
  [
    [
      "Two Sum II",
      "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    ],
    ["3Sum", "https://leetcode.com/problems/3sum/"],
    ["Four Sum", "https://leetcode.com/problems/4sum/"],
  ],

  // Day 10
  [
    ["3Sum", "https://leetcode.com/problems/3sum/"],
    [
      "Container With Most Water",
      "https://leetcode.com/problems/container-with-most-water/",
    ],
    [
      "Squares of a Sorted Array",
      "https://leetcode.com/problems/squares-of-a-sorted-array/",
    ],
  ],

  // Day 11
  [
    ["Move Zeroes", "https://leetcode.com/problems/move-zeroes/"],
    ["Remove Element", "https://leetcode.com/problems/remove-element/"],
    ["Sort Colors", "https://leetcode.com/problems/sort-colors/"],
  ],

  // Day 12
  [
    [
      "Maximum Average Subarray I",
      "https://leetcode.com/problems/maximum-average-subarray-i/",
    ],
    [
      "Minimum Size Subarray Sum",
      "https://leetcode.com/problems/minimum-size-subarray-sum/",
    ],
    [
      "Max Consecutive Ones III",
      "https://leetcode.com/problems/max-consecutive-ones-iii/",
    ],
  ],

  // Day 13
  [
    [
      "Subarray Sum Equals K",
      "https://leetcode.com/problems/subarray-sum-equals-k/",
    ],
    ["Pivot Index", "https://leetcode.com/problems/find-pivot-index/"],
    [
      "Range Sum Query 2D",
      "https://leetcode.com/problems/range-sum-query-2d-immutable/",
    ],
  ],

  // Day 14
  [
    [
      "Maximum Product Subarray",
      "https://leetcode.com/problems/maximum-product-subarray/",
    ],
    [
      "Maximum Sum Circular Subarray",
      "https://leetcode.com/problems/maximum-sum-circular-subarray/",
    ],
    [
      "Best Time to Buy and Sell Stock",
      "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    ],
  ],

  // Day 15
  [
    ["Insert Interval", "https://leetcode.com/problems/insert-interval/"],
    [
      "Non-overlapping Intervals",
      "https://leetcode.com/problems/non-overlapping-intervals/",
    ],
    ["Meeting Rooms", "https://leetcode.com/problems/meeting-rooms/"],
  ],

  // Day 16
  [
    [
      "Search a 2D Matrix II",
      "https://leetcode.com/problems/search-a-2d-matrix-ii/",
    ],
    ["Set Matrix Zeroes", "https://leetcode.com/problems/set-matrix-zeroes/"],
    ["Rotate Image", "https://leetcode.com/problems/rotate-image/"],
  ],

  // Day 17
  [
    ["Rotate Image", "https://leetcode.com/problems/rotate-image/"],
    ["Set Matrix Zeroes", "https://leetcode.com/problems/set-matrix-zeroes/"],
    ["Reshape the Matrix", "https://leetcode.com/problems/reshape-the-matrix/"],
  ],

  // Day 18
  [
    [
      "Best Time to Buy and Sell Stock II",
      "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    ],
    [
      "Stock with Cooldown",
      "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    ],
    [
      "Stock with Transaction Fee",
      "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
    ],
  ],

  // Day 19
  [
    [
      "Maximum Product Subarray",
      "https://leetcode.com/problems/maximum-product-subarray/",
    ],
    [
      "Subarray Sum Equals K",
      "https://leetcode.com/problems/subarray-sum-equals-k/",
    ],
    [
      "Maximum Sum Circular Subarray",
      "https://leetcode.com/problems/maximum-sum-circular-subarray/",
    ],
  ],

  // Day 20
  [
    [
      "Reverse Words in a String",
      "https://leetcode.com/problems/reverse-words-in-a-string/",
    ],
    ["Reverse String II", "https://leetcode.com/problems/reverse-string-ii/"],
    ["Valid Anagram", "https://leetcode.com/problems/valid-anagram/"],
  ],

  // Day 21
  [
    [
      "Valid Palindrome II",
      "https://leetcode.com/problems/valid-palindrome-ii/",
    ],
    [
      "Palindrome Linked List",
      "https://leetcode.com/problems/palindrome-linked-list/",
    ],
    [
      "Longest Palindromic Substring",
      "https://leetcode.com/problems/longest-palindromic-substring/",
    ],
  ],

  // Day 22
  [
    ["Group Anagrams", "https://leetcode.com/problems/group-anagrams/"],
    [
      "Find All Anagrams in a String",
      "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    ],
    ["Isomorphic Strings", "https://leetcode.com/problems/isomorphic-strings/"],
  ],

  // Day 23
  [
    ["Reverse String", "https://leetcode.com/problems/reverse-string/"],
    ["Valid Palindrome", "https://leetcode.com/problems/valid-palindrome/"],
    ["Move Zeroes", "https://leetcode.com/problems/move-zeroes/"],
  ],

  // Day 24
  [
    [
      "Minimum Window Substring",
      "https://leetcode.com/problems/minimum-window-substring/",
    ],
    [
      "Find All Anagrams in a String",
      "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    ],
    [
      "Permutation in String",
      "https://leetcode.com/problems/permutation-in-string/",
    ],
  ],

  // Day 25
  [
    ["Linked List Cycle", "https://leetcode.com/problems/linked-list-cycle/"],
    [
      "Palindrome Linked List",
      "https://leetcode.com/problems/palindrome-linked-list/",
    ],
    [
      "Intersection of Two Linked Lists",
      "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    ],
  ],

  // Day 26
  [
    [
      "Reverse Linked List II",
      "https://leetcode.com/problems/reverse-linked-list-ii/",
    ],
    [
      "Palindrome Linked List",
      "https://leetcode.com/problems/palindrome-linked-list/",
    ],
    [
      "Reverse Nodes in k-Group",
      "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    ],
  ],

  // Day 27
  [
    ["Happy Number", "https://leetcode.com/problems/happy-number/"],
    [
      "Find the Duplicate Number",
      "https://leetcode.com/problems/find-the-duplicate-number/",
    ],
    [
      "Intersection of Two Linked Lists",
      "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    ],
  ],

  // Day 28
  [
    [
      "Remove Linked List Elements",
      "https://leetcode.com/problems/remove-linked-list-elements/",
    ],
    [
      "Delete Node in a Linked List",
      "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    ],
    [
      "Delete Middle Node",
      "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
    ],
  ],

  // Day 29
  [
    ["Add Two Numbers", "https://leetcode.com/problems/add-two-numbers/"],
    [
      "Merge k Sorted Lists",
      "https://leetcode.com/problems/merge-k-sorted-lists/",
    ],
    [
      "Intersection of Two Linked Lists",
      "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    ],
  ],

  // Day 30
  [
    ["Min Stack", "https://leetcode.com/problems/min-stack/"],
    [
      "Evaluate Reverse Polish Notation",
      "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    ],
    ["Simplify Path", "https://leetcode.com/problems/simplify-path/"],
  ],

  // Day 31
  [
    ["Daily Temperatures", "https://leetcode.com/problems/daily-temperatures/"],
    [
      "Next Greater Element II",
      "https://leetcode.com/problems/next-greater-element-ii/",
    ],
    [
      "Largest Rectangle in Histogram",
      "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    ],
  ],

  // Day 32
  [
    [
      "Evaluate Reverse Polish Notation",
      "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    ],
    [
      "Implement Queue using Stacks",
      "https://leetcode.com/problems/implement-queue-using-stacks/",
    ],
    [
      "Largest Rectangle in Histogram",
      "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    ],
  ],

  // Day 33
  [
    [
      "Implement Stack using Queues",
      "https://leetcode.com/problems/implement-stack-using-queues/",
    ],
    [
      "Design Circular Queue",
      "https://leetcode.com/problems/design-circular-queue/",
    ],
    [
      "Number of Recent Calls",
      "https://leetcode.com/problems/number-of-recent-calls/",
    ],
  ],

  // Day 34
  [
    [
      "Moving Average from Data Stream",
      "https://leetcode.com/problems/moving-average-from-data-stream/",
    ],
    [
      "Design Circular Queue",
      "https://leetcode.com/problems/design-circular-queue/",
    ],
    [
      "Implement Stack using Queues",
      "https://leetcode.com/problems/implement-stack-using-queues/",
    ],
  ],

  // Day 35
  [
    ["Fibonacci Number", "https://leetcode.com/problems/fibonacci-number/"],
    ["Climbing Stairs", "https://leetcode.com/problems/climbing-stairs/"],
    ["Pow(x, n)", "https://leetcode.com/problems/powx-n/"],
  ],

  // Day 36
  [
    ["Reverse String", "https://leetcode.com/problems/reverse-string/"],
    ["Sum of Digits", "https://www.geeksforgeeks.org/problems/sum-of-digits/1"],
    [
      "Palindrome String",
      "https://www.geeksforgeeks.org/problems/palindrome-string/1",
    ],
  ],

  // Day 37
  [
    ["Combination Sum", "https://leetcode.com/problems/combination-sum/"],
    ["Subsets II", "https://leetcode.com/problems/subsets-ii/"],
    [
      "Letter Combinations of a Phone Number",
      "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    ],
  ],

  // Day 38
  [
    ["Combination Sum", "https://leetcode.com/problems/combination-sum/"],
    ["Subsets", "https://leetcode.com/problems/subsets/"],
    [
      "Letter Combinations of a Phone Number",
      "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    ],
  ],

  // Day 39
  [
    ["Combination Sum", "https://leetcode.com/problems/combination-sum/"],
    ["Subsets II", "https://leetcode.com/problems/subsets-ii/"],
    [
      "Palindrome Partitioning",
      "https://leetcode.com/problems/palindrome-partitioning/",
    ],
  ],

  // Day 40
  [
    [
      "Search Insert Position",
      "https://leetcode.com/problems/search-insert-position/",
    ],
    [
      "Guess Number Higher or Lower",
      "https://leetcode.com/problems/guess-number-higher-or-lower/",
    ],
    ["Sqrt(x)", "https://leetcode.com/problems/sqrtx/"],
  ],

  // Day 41
  [
    [
      "Search Insert Position",
      "https://leetcode.com/problems/search-insert-position/",
    ],
    ["Find Peak Element", "https://leetcode.com/problems/find-peak-element/"],
    [
      "Search in Rotated Sorted Array",
      "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    ],
  ],

  // Day 42
  [
    [
      "Find Minimum in Rotated Sorted Array",
      "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    ],
    ["Search a 2D Matrix", "https://leetcode.com/problems/search-a-2d-matrix/"],
    [
      "Search in Rotated Sorted Array II",
      "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    ],
  ],

  // Day 43
  [
    [
      "Capacity To Ship Packages",
      "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    ],
    [
      "Split Array Largest Sum",
      "https://leetcode.com/problems/split-array-largest-sum/",
    ],
    [
      "Minimum Days to Make Bouquets",
      "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    ],
  ],

  // Day 44
  [
    [
      "Search Insert Position",
      "https://leetcode.com/problems/search-insert-position/",
    ],
    [
      "Find Minimum in Rotated Sorted Array",
      "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    ],
    [
      "Koko Eating Bananas",
      "https://leetcode.com/problems/koko-eating-bananas/",
    ],
  ],

  // Day 45
  [
    ["Invert Binary Tree", "https://leetcode.com/problems/invert-binary-tree/"],
    ["Same Tree", "https://leetcode.com/problems/same-tree/"],
    [
      "Balanced Binary Tree",
      "https://leetcode.com/problems/balanced-binary-tree/",
    ],
  ],

  // Day 46
  [
    [
      "Preorder Traversal",
      "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    ],
    [
      "Postorder Traversal",
      "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    ],
    [
      "Level Order Traversal",
      "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    ],
  ],

  // Day 47
  [
    ["Symmetric Tree", "https://leetcode.com/problems/symmetric-tree/"],
    [
      "Balanced Binary Tree",
      "https://leetcode.com/problems/balanced-binary-tree/",
    ],
    [
      "Diameter of Binary Tree",
      "https://leetcode.com/problems/diameter-of-binary-tree/",
    ],
  ],

  // Day 48
  [
    ["Path Sum", "https://leetcode.com/problems/path-sum/"],
    [
      "Lowest Common Ancestor",
      "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    ],
    [
      "Diameter of Binary Tree",
      "https://leetcode.com/problems/diameter-of-binary-tree/",
    ],
  ],

  // Day 49
  [
    [
      "Find if Path Exists in Graph",
      "https://leetcode.com/problems/find-if-path-exists-in-graph/",
    ],
    [
      "Number of Provinces",
      "https://leetcode.com/problems/number-of-provinces/",
    ],
    ["Clone Graph", "https://leetcode.com/problems/clone-graph/"],
  ],

  // Day 50
  [
    ["Flood Fill", "https://leetcode.com/problems/flood-fill/"],
    ["Rotting Oranges", "https://leetcode.com/problems/rotting-oranges/"],
    ["01 Matrix", "https://leetcode.com/problems/01-matrix/"],
  ],
];

export const PHASES = phaseInfo.map((p, i) => ({
  id: i + 1,
  title: p[0],
  range: `Days ${p[1]}–${p[2]}`,
  days: Array.from({ length: p[2] - p[1] + 1 }, (_, j) => p[1] + j),
  description: `Practice core ${p[0].toLowerCase()} patterns.`,
}));

export const ROADMAP_DAYS = Array.from({ length: 50 }, (_, i) => {
  const day = i + 1;

  const phase = PHASES.find((p) => p.days.includes(day));

  const title = problems[i] || "DSA practice problem";

  const related = similarProblemSets[i] || [];

  return {
    day,
    phaseId: phase.id,
    phaseTitle: phase.title,

    topic: topics[i] || "Graph practice",

    objective: `Understand ${
      topics[i] || "this topic"
    } and apply the pattern to a coding problem.`,

    difficulty: day > 12 && day % 3 === 0 ? "Medium" : "Easy",

    title,

    problemDescription: `Solve “${title}” and explain your approach and complexity.`,

    platform: problemUrls[i].includes("geeksforgeeks.org")
      ? "GeeksforGeeks"
      : "LeetCode",

    url: problemUrls[i],

    videoUrl: VIDEO_SOLUTIONS[i] || "",

    similar: related.map((item, j) => ({
      id: `${day}-${j + 1}`,

      title: item[0],

      difficulty: j === 2 ? "Medium" : "Easy",

      platform: item[1].includes("geeksforgeeks.org")
        ? "GeeksforGeeks"
        : "LeetCode",

      url: item[1],
    })),
  };
});
