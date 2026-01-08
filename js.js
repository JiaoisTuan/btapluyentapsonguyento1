document.getElementById("Click").addEventListener("click", function () {
    let max =(prompt("Số bạn muốn đoán trong khoảng lớn nhất là bao nhiêu? ;"));
    let counter=0
    if(max===null||max===""){
        return;
    }
    max=Number(max)
    let secret=Math.floor(Math.random() * max) + 1
    while(true){
    let guess  =  (prompt("Nhập số bạn đoán :"))
        guess=Number(guess);
        counter++;
        if(guess===null){
            break;

        } else if(counter===3){
            alert("ban da het so lan doan ")
            break;
        }
        else if(guess===secret){
            alert("Chuc mung ban da doan dung")
            break;
        } else if(secret>guess){
            alert("So ban doan nho hon")

        }
        else{
            alert("So ban doan lon hon")
        }

    }

})