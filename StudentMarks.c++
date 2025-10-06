#include <iostream>
using namespace std;
int main()
{
    // input: Name, RegistrationNumber, Marks in 4Subjects
    // Output: Name, RegistrationNumber, The Marks Entered, Total, Average

    string stdName, stdRegNumber;
    double subject1, subject2, subject3, subject4, total, average;

    cout << "Hello there enter your name and registration number" << endl;
    cout << "Student Name: ";                getline(cin, stdName);
    cout << "Student Registration Number: "; cin >> stdRegNumber;

    cout << "\n\nEnter " + stdName + "'s marks for the follwing subjects" << endl;
    cout << "Subject 1: "; cin >> subject1;
    cout << "Subject 2: "; cin >> subject2;
    cout << "Subject 3: "; cin >> subject3;
    cout << "Subject 4: "; cin >> subject4;

    cout << "--------------- Student Details ---------------" << endl;
    cout << "Student Name       : " << stdName << endl;
    cout << "Registration Number: " << stdRegNumber << endl;

    cout << "\n--------------- Student Marks ---------------" << endl;
    cout << "Subject 1: " << subject1 << endl;
    cout << "Subject 2: " << subject2 << endl;
    cout << "Subject 3: " << subject3 << endl;
    cout << "Subject 4: " << subject4 << endl;

    cout << "\n--------------- Student Report ---------------" << endl;
    total = subject1 + subject2 + subject3 + subject4;
    average = total / 4;
    cout<<"Total Marks:"<<total<<endl;
    cout<<"Average Mark:"<<average<<endl;
    
    return 0;
}