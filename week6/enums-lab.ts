//task 1: Default numbering
enum Direction{
    Up,
    Down,
    Left,
    Right
}
console.log("Task 1");
console.log(Direction.Up);
console.log(Direction.Down);
console.log(Direction.Left);
console.log(Direction.Right);
console.log();

//task 2: setting your own numbers
enum Priority{Low = 1, Medium, High}
enum HttpStatus{OK = 200, NotFound = 404, ServerError = 500}

console.log("Task 2");
console.log(Priority.Low);
console.log(Priority.Medium);
console.log(Priority.High);
console.log(HttpStatus.NotFound);
console.log()

//task 3: reverse mapping
console.log("Task 3");
console.log(Direction[2]);
console.log("Saved value 3 means: " , Priority[3]);

//task 4: Using a numeric enum in a finction
console.log("Task 4") 
function isUrgent(priority: Priority): boolean{
    return priority >= Priority.High;
}
console.log(isUrgent(Priority.Low));
console.log(isUrgent(Priority.High));
// this should produce a TypeScript error
//console.log(isUrgent("High"));
console.log();

//part B Stirng enums
//task 5: A String enum
console.log("Task 5");
enum OrderStatus{
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}
let status: OrderStatus = OrderStatus.Pending;
console.log(status);
status = OrderStatus.Shipped;
console.log(status);
//returns error
//status = "SHIPPED";
console.log();

//task 6: A switch over a string enum
function getMessage(s: OrderStatus): string {

    switch (s) {
        case OrderStatus.Pending:
            return "Your order is being prepared";

        case OrderStatus.Shipped:
            return "Your order is on the way";

        case OrderStatus.Delivered:
            return "Your order has arrived";
    }
}
console.log("Task 6 ")
console.log(getMessage(OrderStatus.Shipped));
console.log()

//task 7: Listing the values
console.log("Task 7")
console.log(Object.values(OrderStatus));
console.log(Object.keys(Direction));
const directionNames = Object.keys(Direction).filter(
    key => isNaN(Number(key))
);
console.log(directionNames);
console.log();

//task 8: checking a plain stirng
function toOrderStatus(input: string): OrderStatus | undefined {

    if (Object.values(OrderStatus).includes(input as OrderStatus)) {
        return input as OrderStatus;
    }

    return undefined;
}
console.log("Task 8")
console.log(toOrderStatus("DELIVERED"));
console.log(toOrderStatus("LOST"));

//choose numeric enums when values represent ordered options or numeric states
//choose stirng enum when values represent a word or label. 