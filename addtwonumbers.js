// Definition for singly-linked list node
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function addTwoNumbers(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null || carry !== 0) {
        let x = l1 ? l1.val : 0;
        let y = l2 ? l2.val : 0;
        let sum = x + y + carry;

        carry = Math.floor(sum / 10);
        current.next = new ListNode(sum % 10);
        current = current.next;

        if (l1) l1 = l1.next;
        if (l2) l2 = l2.next;
    }

    return dummy.next;
}
 function makeList(arr) {
    let dummy = new ListNode(0), curr = dummy;
    for (let val of arr) {
        curr.next = new ListNode(val);
        curr = curr.next;
    }
    return dummy.next;
}

function printList(head) {
    let out = [];
    while (head) {
        out.push(head.val);
        head = head.next;
    }
    console.log(out.join(" - "));
}

let l1 = makeList([2, 4, 3]);
let l2 = makeList([5, 6, 4]);

let result = addTwoNumbers(l1, l2);
printList(result); // Output: 7 - 0 - 8
