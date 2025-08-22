(() =>{
    
    function displayError(elem, message) {
        //การดึงparentElement เพราะเวลามี error มันจะขึ้น error ของ field ที่มีปัญหา 
        // ไม่งั้นถ้าใช้ document.querySelector('small') ตรงไหนที่มีปัญหา มันจะไปขึ้น error ของ small อันแรกที่ระบบตรวจจับได้เสมอ
        const smallElem = elem.parentElement.querySelector('small');
        // การใช้ .innerText เป็นการเพิ่มข้อความใหม่ใส่เข้าใน HTML โดยใช้ JS 
        //เช่นผู้ใช่เคยกรอกอีเมลผิดก็ให้มันขึ้น Error แต่ถ้าใส่ถูก ก็เปลี่ยนน '' หรือค่าว่าง
        smallElem.innerText = message;
        elem.classList.add('invalid');
        form.classList.add('invalid');
    }
    
    function displaySuccess() {
        document.body.innerHTML = ''; //อันนี้เพื่อบอกว่า ถ้า email, password ผ่าน จะลบทั้งหมดในหน้าลงออก ก็คือหน้า sign in และทำให้หน้าว่างเปล่า

        const pElem = document.createElement('p'); //แอด p เข้าไปใน HTML โดยไม่ต้องไปแก้ในนั้น แต่พิมลงได้เลยใน JS
        pElem.innerText = 'You have been logged in successfully';
        pElem.classList.add('success'); //เอาไว้ add class ให้ p หรือ add เพิ่มจากที่มีอยุ่แล้วใน html ก็ได้ ถ้าอยากลบให้ .remove
        document.body.appendChild(pElem); // นำ Element <p> นี้ไป ใส่ไว้ใน <body> ของหน้าเว็บ ทำให้ Element นี้ปรากฏบนหน้าจอให้ผู้ใช้เห็นครับ
        //ถ้าไม่ใส่บรรทัดด้านบน ทุกอย่างจะปรากฏอยุ่แค่ใน memory เท่านั้น คำสั่งด้านบนจึงมีไว้  เพื่อ "แนบ" Element นั้นเข้าไปเป็นลูกของ Parent Element 
        // ที่มีอยู่แล้วครับ . ในกรณีนี้คือ <body> ซึ่งเป็น Element หลักของหน้าเว็บ
    }

    function resetState(elem){
        const smallElem = elem.parentElement.querySelector('small');
        smallElem.innerText = '';
        elem.classList.remove('invalid');
        form.classList.remove('invalid');
    }

    function validateLength(elem, min, max){
        const val = elem.value;
        
        if(val.length < min || val.length > max) {
            const elemName = elem.getAttribute('name');
            displayError(elem, `${elemName} length must be between ${min} and ${max}`);
        }
    }

    function validateEmail(elem) {
        // ใส่ S เพื่อบอกว่าตัวตามหลังคือ String เวลาใส่ . อย่างเดียวจะกลายเป็นขอรับค่าอะไรก็ได้ ตัวแปร ตัวเลข แต่ใส่ \. เพื่อบอกว่าอยากได้ . จริงๆไม่ใช่ตัวอื่น
        const regex = /\S+@\S+\.\S+/; //เป็นรูปแบบฟอร์มอีเมล String+ @ + String + . + String

        if(!regex.test(elem.value)) {
            displayError(elem, 'Email must be valid');
        }
    }

    function validateForm(event){
       event.preventDefault();

       const emailElem = document.getElementById('email');
       const passwordElem = document.getElementById('password');
       
       resetState(emailElem);
       resetState(passwordElem);

       //เพื่อระบุความยาวต่ำสุด มากสุดของ email
       validateLength(emailElem, 10, 20); 
       validateLength(passwordElem, 8, 20);

       validateEmail(emailElem);

       const isValidForm = !form.classList.contains('invalid'); //.classList.contains มีไว้ตรวจสอบ class ว่า true or false
       if (isValidForm) {
        displaySuccess();
       }
        }

    function run() {
        const formElem = document.querySelector('form');
        formElem.addEventListener('submit', validateForm);
    }
    run(); 
})();


// เพิ่มเติม pElem.classList.toggle('active');
// ถ้าไม่มีคลาส 'active' จะเพิ่มเข้ามา ถ้ามีอยู่แล้วจะลบออก