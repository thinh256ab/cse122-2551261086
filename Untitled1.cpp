#include <iostream>
using namespace std;
bool nguyenTo(int n, int i = 2) {
    if (n < 2)
        return false;
    if (i * i > n)
        return true;
    if (n % i == 0)
        return false;
    return nguyenTo(n, i + 1);
}
int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[i] > a[j]) {
                int temp = a[i];
                a[i] = a[j];
                a[j] = temp;
            }
        }
    }
    bool coSoNguyenTo = false;
    for (int i = 0; i < n; i++) {
        if (nguyenTo(a[i])) {
            coSoNguyenTo = true;
            break;
        }
    }
    if (!coSoNguyenTo) {
        cout << "Khong co so nguyen to trong mang!";
    }
    else {
        cout << "Cac so nguyen to: ";

        for (int i = 0; i < n; i++) {

            if (nguyenTo(a[i])) {
                if (i == 0 || a[i] != a[i - 1]) {
                    cout << a[i] << " ";
                }
            }
        }
    }
    return 0;
}
