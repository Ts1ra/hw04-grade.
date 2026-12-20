
// პროგრამა განსაზღვრავს სტუდენტის შეფასებას და ჩაბარებას

const score = 91;

// შეფასების განსაზღვრა
let grade;

if (score >= 91) {
    grade = 'A';
} else if (score >= 81) {
    grade = 'B';
} else if (score >= 71) {
    grade = 'C';
} else if (score >= 61) {
    grade = 'D';
} else {
    grade = 'F';
}

// ჩააბარა თუ არა სტუდენტმა
const result = score >= 51 ? 'passed' : 'not passed';

// შეფასების მიხედვით შეტყობინება
console.log('შეფასება:', grade);
console.log('შედეგი:', result);

switch (grade) {
    case 'A':
        console.log('შესანიშნავი შედეგია!');
        break;
    case 'B':
        console.log('ძალიან კარგი შედეგია!');
        break;
    case 'C':
        console.log('კარგი შედეგია!');
        break;
    case 'D':
        console.log('დამაკმაყოფილებელი შედეგია!');
        break;
    case 'F':
        console.log('სამწუხაროდ, ვერ ჩააბარე.');
        break;
    default:
        console.log('უცნობი შეფასება.');
}

