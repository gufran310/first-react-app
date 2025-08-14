function Hello() {
    // Dynamic component using {}symbal and means code javascript writing

    let myName = 'Gufran'
    let Number = 4321;
    let fullName = () => {
        return 'Gufran Siddiqui'
    }


    return <p>
        This is Massage: {Number}, I am your master {fullName()}
    </p>
}

export default Hello;