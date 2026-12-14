let bolshayaforma = document.forms.BolshayaForma;
let spisok = JSON.parse(localStorage.getItem('spisok')) || [];
const clearButton = document.getElementById('clear');
const showButton = document.getElementById('show');

for (const elem of spisok) {
    creatcard(elem) 
}

bolshayaforma.addEventListener('submit', (event) => {
    event.preventDefault();
    let flag = true;
    if (spisok.length == 0) {
        newid = 0
    }else{
        let i = spisok[spisok.length - 1]
        newid = i.id + 1
    }

    let usernameError = document.getElementById('username-error');
    let usersumError = document.getElementById('usersum-error');
    let userdateError = document.getElementById('userdate-error');
    let useremailError = document.getElementById('useremail-error');
    let pincodeError = document.getElementById('pincode-error');

    if (!bolshayaforma.username.validity.valid || bolshayaforma.username.value === '') {
        usernameError.textContent = '*Вводи имя по правилам';
        flag = false;
    } else {
        usernameError.textContent = '';
    }

    if (!bolshayaforma.usersum.validity.valid || bolshayaforma.usersum.value === '') {
        usersumError.textContent = '*Введи нормальную сумму';
        flag = false;
    } else {
        usersumError.textContent = '';
    }

    if (bolshayaforma.useremail.value !== '' ) {
        if (!bolshayaforma.useremail.validity.valid) {
            useremailError.textContent = '*Введи email по правилам или ваще не вводи';
            flag = false;
        } else {
            useremailError.textContent = '';
        }
    }

    if (!bolshayaforma.userdate.validity.valid || bolshayaforma.userdate.value === '') {
        userdateError.textContent = '*Введи дату в указанном промежутке';
        flag = false;
    } else {
        userdateError.textContent = '';
    }

    if (bolshayaforma.pincode.value !== '' ) {
        if (!bolshayaforma.pincode.validity.valid) {
            pincodeError.textContent = '*Введи пин-код по правилам или ваще не вводи';
            flag = false;
        } else {
            pincodeError.textContent = '';
        }
    }

    if (flag) {
        let vvod = {
            id: newid++,
            name: bolshayaforma.username.value,
            sum: bolshayaforma.usersum.value,
            email: bolshayaforma.useremail.value !== '' ? bolshayaforma.useremail.value : 'не введен',
            date: bolshayaforma.userdate.value,
            pincode: bolshayaforma.pincode.value !== '' ? bolshayaforma.pincode.value : 'не введен',
            priority: bolshayaforma.userrange.value,
            regular: bolshayaforma.usercheckbox.checked ? 'Да' : 'Нет',
            type: bolshayaforma.userradio.value,
            currency: bolshayaforma.userselect.value
        };

        spisok.push(vvod);
        localStorage.setItem('spisok', JSON.stringify(spisok));

        creatcard(vvod)


        bolshayaforma.reset();

    }
});


bolshayaforma.pincode.addEventListener('input', () => {
    if (bolshayaforma.pincode.value === '4762') {
        document.documentElement.style.setProperty('--btn-display', 'inline-block');
    } else {
        document.documentElement.style.setProperty('--btn-display', 'none');
    }
});

function creatcard(vvod) {
    const card = document.getElementById('card')
    const outcard = document.createElement('div')

    const divvivod = document.createElement('div')
    divvivod.textContent = "Вы ввели:\n" +
        "Имя: " + vvod.name + "\n" +
        "Сумма: " + vvod.sum + " " + vvod.currency + "\n" +
        "Email: " + vvod.email + "\n" +
        "Дата: " + vvod.date + "\n" +
        "Пин-код: " + vvod.pincode + "\n" +
        "Приоритет: " + vvod.priority + "\n" +
        "Регулярный: " + vvod.regular + "\n" +
        "Тип: " + vvod.type;

    const btndel = document.createElement('button')
    btndel.textContent = "Удалить"

    function dell() {
        let rezult = spisok.findIndex((ellem) => {
            return vvod.id == ellem.id
        })
        spisok.splice(rezult, 1)
        localStorage.setItem('spisok', JSON.stringify(spisok));

        btndel.removeEventListener ("click", dell)
        outcard.remove()
    }
    
    btndel.addEventListener("click", dell)

    outcard.appendChild(divvivod);
    outcard.appendChild(btndel);
    card.appendChild(outcard);
}

clearButton.addEventListener('click', () => {
    spisok = [];
    localStorage.removeItem('spisok');
    document.getElementById('card').textContent = 'Комментарии по вводу';
});

showButton.addEventListener('click', () => {
    console.log(spisok);
});