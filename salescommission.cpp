#include <iostream>
using namespace std;

double ifCommission(double salesVolume)
{
    double commission;
    if (salesVolume < 2000){commission = 0.03 * salesVolume;}
    else if (salesVolume < 3000){commission = 0.06 * salesVolume;}
    else if (salesVolume < 4000){commission = 0.09 * salesVolume;}
    else if (salesVolume < 5000){commission = 0.12 * salesVolume;}
    else{commission = 0.15 * salesVolume;}
    return commission;
}

double switchCommission(double salesVolume)
{
    double commission;
    int category;

    if (salesVolume < 2000){category = 1;}
    else if (salesVolume < 3000){category = 2;}
    else if (salesVolume < 4000){category = 3;}
    else if (salesVolume < 5000){category = 4;}
    else{category = 5;}

    switch (category){
    case (1):
        commission = 0.03 * salesVolume;
        break;
    case (2):
        commission = 0.06 * salesVolume;
        break;
    case (3):
        commission = 0.09 * salesVolume;
        break;
    case (4):
        commission = 0.12 * salesVolume;
        break;
    case (5):
        commission = 0.12 * salesVolume;
        break;
    default:
        commission = 0;
    }

    return commission;
}

int main()
{
    // Output: Sales agent name, Volume made, and Commission
    string salesAgent;
    double salesVolume;

    cout << "Hello there!" << endl;
    cout << "Enter name of sales agent" << endl;
    getline(cin, salesAgent);

    cout << "Enter sales volume made by " << salesAgent << endl;
    cin >> salesVolume;

    cout << endl
         << "------------------ Report ------------------" << endl;
    cout << "Sales Agent Name : " << salesAgent << endl;
    cout << "Sales Volume Made: " << salesVolume << endl;
    cout << "Commission made  :"<<endl; 
    cout <<"\tAnswer generated from using if statement: " << ifCommission(salesVolume) << endl;
    cout <<"\tAnswer generated from using switch statement: " << switchCommission(salesVolume) << endl;

    return 0;
}
