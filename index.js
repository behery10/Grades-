let degree = +prompt('Please Enter your degree ');

switch (true) {
    case (degree >= 0 && degree < 50):
        document.writeln('F');
        break;
    case (degree >= 50 && degree < 65):
        document.writeln('D');
        break;
    case (degree >= 65 && degree < 75):
        document.writeln('C');
        break;
    case (degree >= 75 && degree < 85):
        document.writeln('B');
        break;
    case (degree >= 85 && degree <= 100):
        document.writeln('A');
        break;
    default:
        document.writeln('aktb arkam 3dla');
}
