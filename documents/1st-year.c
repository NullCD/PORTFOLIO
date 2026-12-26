#include <stdio.h>

#define MAX_ITEMS 50

typedef struct {
    const char *name;
    double price;
} StoreItem;

void print_header(double balance, double savings, double cart) {
    printf("\n========================================\n");
    printf("   IVERSON BANKING & STORE KIOSK (C)    \n");
    printf("========================================\n");
    printf("  Account Balance : PHP %.2f\n", balance);
    printf("  Savings Bucket  : PHP %.2f\n", savings);
    printf("  Cart Total      : PHP %.2f\n", cart);
    printf("----------------------------------------\n");
}

void print_menu(void) {
    printf("  [1] Deposit to Account Balance\n");
    printf("  [2] Move Balance -> Savings\n");
    printf("  [3] Pull Savings -> Balance\n");
    printf("  [4] Add Store Item to Cart\n");
    printf("  [5] Checkout Cart (Paid from Balance)\n");
    printf("  [6] Reset Kiosk\n");
    printf("  [0] Exit\n");
    printf("----------------------------------------\n");
    printf("Select an option: ");
}

int read_int(void) {
    int value;
    if (scanf("%d", &value) != 1) {
        while (getchar() != '\n');
        return -1;
    }
    return value;
}

double read_amount(const char *prompt) {
    double amount;
    printf("%s", prompt);
    if (scanf("%lf", &amount) != 1) {
        while (getchar() != '\n');
        return -1.0;
    }
    return amount;
}

int main(void) {
    double balance = 1000.00;
    double savings = 500.00;
    double cart = 0.00;

    const char *cart_items[MAX_ITEMS];
    int item_count = 0;

    const StoreItem store[] = {
        {"Notebook", 120.00},
        {"USB Drive", 350.00},
        {"Coffee Cup", 180.00}
    };
    const int store_size = (int)(sizeof(store) / sizeof(store[0]));

    int running = 1;
    printf("BOOT // Kiosk initialized (Balance PHP 1000.00, Savings PHP 500.00).\n");

    while (running) {
        print_header(balance, savings, cart);
        print_menu();

        int choice = read_int();
        switch (choice) {
            case 1: {
                double amt = read_amount("Enter deposit amount (PHP): ");
                if (amt <= 0) {
                    printf("WARN // Enter an amount greater than 0.\n");
                } else {
                    balance += amt;
                    printf("BANK // Deposited PHP %.2f into account balance.\n", amt);
                }
                break;
            }
            case 2: {
                double amt = read_amount("Amount to move to Savings (PHP): ");
                if (amt <= 0) {
                    printf("WARN // Enter an amount greater than 0.\n");
                } else if (balance < amt) {
                    printf("ERR  // Insufficient account balance (PHP %.2f).\n", balance);
                } else {
                    balance -= amt;
                    savings += amt;
                    printf("SAVE // Transferred PHP %.2f -> Savings.\n", amt);
                }
                break;
            }
            case 3: {
                double amt = read_amount("Amount to pull from Savings (PHP): ");
                if (amt <= 0) {
                    printf("WARN // Enter an amount greater than 0.\n");
                } else if (savings < amt) {
                    printf("ERR  // Insufficient savings balance (PHP %.2f).\n", savings);
                } else {
                    savings -= amt;
                    balance += amt;
                    printf("SAVE // Pulled PHP %.2f -> Account Balance.\n", amt);
                }
                break;
            }
            case 4: {
                if (item_count >= MAX_ITEMS) {
                    printf("WARN // Cart is full (%d items max).\n", MAX_ITEMS);
                    break;
                }
                printf("\n  --- STORE ITEMS (PAID FROM BALANCE) ---\n");
                for (int i = 0; i < store_size; i++) {
                    printf("  [%d] %-12s PHP %.2f\n", i + 1, store[i].name, store[i].price);
                }
                printf("  [0] Cancel\n");
                printf("Choose item: ");
                int pick = read_int();
                if (pick >= 1 && pick <= store_size) {
                    const StoreItem chosen = store[pick - 1];
                    cart += chosen.price;
                    cart_items[item_count++] = chosen.name;
                    printf("STORE // Added %s (PHP %.2f) to cart.\n", chosen.name, chosen.price);
                } else if (pick != 0) {
                    printf("WARN // Invalid item selection.\n");
                }
                break;
            }
            case 5: {
                if (cart <= 0 || item_count == 0) {
                    printf("WARN // Cart is empty.\n");
                } else if (balance < cart) {
                    printf("ERR  // Insufficient balance (PHP %.2f) for PHP %.2f cart.\n", balance, cart);
                } else {
                    balance -= cart;
                    printf("PAID // Checked out [");
                    for (int i = 0; i < item_count; i++) {
                        printf("%s%s", cart_items[i], (i < item_count - 1) ? ", " : "");
                    }
                    printf("] for PHP %.2f from balance.\n", cart);
                    cart = 0.00;
                    item_count = 0;
                }
                break;
            }
            case 6:
                balance = 1000.00;
                savings = 500.00;
                cart = 0.00;
                item_count = 0;
                printf("BOOT // Kiosk reset to defaults.\n");
                break;
            case 0:
                printf("EXIT // Thank you for using the kiosk.\n");
                running = 0;
                break;
            default:
                printf("WARN // Invalid menu option. Choose 0-6.\n");
                break;
        }
    }

    return 0;
}
