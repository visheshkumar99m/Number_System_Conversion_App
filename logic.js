// convert number binary into octal
function binaryTooctal(num)
{
    let i
    let sum=0
    let rem
    let newstr=""
    str=(num.length)-1
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(2,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%8
        newstr+=rem
        sum=sum/8
        sum=Math.floor(sum)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//convert number binary into decimal
function binaryTodecimal(num)
{
    let i
    let sum=0
    let rem
    str=(num.length)-1
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(2,str)
        sum=sum+(v*p)
        str=str-1
    }
    sum=String(sum)
    return sum
}
//convert number binary into hexadecimal
function binaryTohexadecimal(num)
{
    let i
    let sum=0
    let rem
    arr=[]
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(2,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%16
        arr.push(rem)
        sum=sum/16
        sum=Math.floor(sum)
    }
    for(let j=0;j<arr.length;j++)
    {
        if(arr[j]==10)
        {
            newstr+='A'
        }
        else if(arr[j]==11)
        {
            newstr+='B'
        }
        else if(arr[j]==12)
        {
            newstr+='C'
        }
        else if(arr[j]==13)
        {
            newstr+='D'
        }
        else if(arr[j]==14)
        {
            newstr+='E'
        }
        else if(arr[j]==15)
        {
            newstr+='F'
        }
        else{
            newstr+=String(arr[j])
        }
    }
    newstr=newstr.split("").reverse().join('')
    return newstr
}
//convert number decimal into binary
function decimalTobinary(num)
{
    let temp=Number(num)
    let rem
    let newstr=""
    while(temp>0)
    {
        rem=temp%2
        newstr+=rem
        temp=temp/2
        temp=Math.floor(temp)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//convert number decimal into octal
function decimalTooctal(num)
{
    let temp=Number(num)
    let rem
    let newstr=""
    while(temp>0)
    {
        rem=temp%8
        newstr+=rem
        temp=temp/8
        temp=Math.floor(temp)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//convert number decimal into hexadecimal
function decimalTohexadecimal(num)
{
    let rem
    let arr=[]
    let sum=Number(num)
    let newstr=""
    while(sum>0)
    {
        rem=sum%16
        arr.push(rem)
        sum=sum/16
        sum=Math.floor(sum)
    }
    for(let j=0;j<arr.length;j++)
    {
        if(arr[j]==10)
        {
            newstr+='A'
        }
        else if(arr[j]==11)
        {
            newstr+='B'
        }
        else if(arr[j]==12)
        {
            newstr+='C'
        }
        else if(arr[j]==13)
        {
            newstr+='D'
        }
        else if(arr[j]==14)
        {
            newstr+='E'
        }
        else if(arr[j]==15)
        {
            newstr+='F'
        }
        else{
            newstr+=String(arr[j])
        }
    }
    newstr=newstr.split("").reverse().join('')
    return newstr
}
//convert number octal into binary
function octalTobinary(num)
{
    let i
    let sum=0
    let rem
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(8,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%2
        newstr+=rem
        sum=sum/2
        sum=Math.floor(sum)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//convert number octal into decimal
function octalTodecimal(num){
    let i
    let sum=0
    let rem
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(8,str)
        sum=sum+(v*p)
        str=str-1
    }
    return sum
}
//convert number octal into hexadecimal
function octalTohexadecimal(num)
{
    let i
    let sum=0
    let rem
    arr=[]
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        v=Number(num[i])
        p=Math.pow(8,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%16
        arr.push(rem)
        sum=sum/16
        sum=Math.floor(sum)
    }
    for(let j=0;j<arr.length;j++)
    {
        if(arr[j]==10)
        {
            newstr+='A'
        }
        else if(arr[j]==11)
        {
            newstr+='B'
        }
        else if(arr[j]==12)
        {
            newstr+='C'
        }
        else if(arr[j]==13)
        {
            newstr+='D'
        }
        else if(arr[j]==14)
        {
            newstr+='E'
        }
        else if(arr[j]==15)
        {
            newstr+='F'
        }
        else{
            newstr+=String(arr[j])
        }
    }
    newstr=newstr.split("").reverse().join('')
    return newstr
}
//convert number hexadecimal to binary
function hexaTobinary(num)
{
    let i
    let sum=0
    let rem
    arr=[]
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        if(num[i]=='A' || num[i]=='a')
        {
            v=10
        }
        else if(num[i]=='B' || num[i]=='b')
        {
            v=11
        }
        else if(num[i]=='C' || num[i]=='c')
        {
            v=12
        }
        else if(num[i]=='D' || num[i]=='d')
        {
            v=13
        }
        else if(num[i]=='E' || num[i]=='e')
        {
            v=14
        }
        else if(num[i]=='F' || num[i]=='f')
        {
            v=15
        }
        else{
            v=Number(num[i])
        }
        p=Math.pow(16,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%2
        newstr+=rem
        sum=sum/2
        sum=Math.floor(sum)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//convert number hexadecimal into decimal
function hexaTodecimal(num)
{
    let i
    let sum=0
    str=(num.length)-1
    for(i=0;i<num.length;i++)
    {
        if(num[i]=='A' || num[i]=='a')
        {
            v=10
        }
        else if(num[i]=='B' || num[i]=='b')
        {
            v=11
        }
        else if(num[i]=='C' || num[i]=='c')
        {
            v=12
        }
        else if(num[i]=='D' || num[i]=='d')
        {
            v=13
        }
        else if(num[i]=='E' || num[i]=='e')
        {
            v=14
        }
        else if(num[i]=='F' || num[i]=='f')
        {
            v=15
        }
        else{
            v=Number(num[i])
        }
        p=Math.pow(16,str)
        sum=sum+(v*p)
        str=str-1
    }
    return sum
}
//convert number hexadecimal into octal
function hexaTooctal(num)
{
    let i
    let sum=0
    let rem
    arr=[]
    str=(num.length)-1
    newstr=''
    for(i=0;i<num.length;i++)
    {
        if(num[i]=='A' || num[i]=='a')
        {
            v=10
        }
        else if(num[i]=='B' || num[i]=='b')
        {
            v=11
        }
        else if(num[i]=='C' || num[i]=='c')
        {
            v=12
        }
        else if(num[i]=='D' || num[i]=='d')
        {
            v=13
        }
        else if(num[i]=='E' || num[i]=='e')
        {
            v=14
        }
        else if(num[i]=='F' || num[i]=='f')
        {
            v=15
        }
        else{
            v=Number(num[i])
        }
        p=Math.pow(16,str)
        sum=sum+(v*p)
        str=str-1
    }
    while(sum>0)
    {
        rem=sum%8
        newstr+=rem
        sum=sum/8
        sum=Math.floor(sum)
    }
    newstr=newstr.split("").reverse().join("")
    return newstr
}
//check number fucntion binary,octal,decimal,hexadecimal
function octal(num){
    let ans
    if(num.length==0)
    {
        ans=1
    }
    else{
        for(const x of num)
        {
            v=Number(x)
            if(v>=0 && v<=7)
            {
                ans=3
            }
            else{
                ans=2
                break
            }
        }
    }
    return ans
}
function decimal(num)
{
    let ans
    if(num.length==0)
    {
        ans=1
    }
    else
    {
        for(const x of num)
        {
            v=Number(x)
            if(v>=0 && v<=9)
            {
                ans=3
            }
            else
            {
                ans=2
            }
        }
    }
    return ans
}
function binary(num)
{
    let ans
    if(num.length==0)
    {
        ans=1
    }
    else{
        for(const x of num)
        {
            if(x=='0' || x=='1')
            {
                ans=3
            }
            else{
                ans=2
                break
            }
        }
    }
    return ans
}
function hexadecimal(num)
{
    let ans
    let i
    if(num.length==0)
    {
        ans=1
    }
    else{
        for(i=0;i<num.length;i++)
        {
            if(num[i]=='A' || num[i]=='B' || num[i]=='C' || num[i]=='D' || num[i]=='E' || num[i]=='F' || 
            num[i]=='a' || num[i]=='b' || num[i]=='c' || num[i]=='d' || num[i]=='e' || num[i]=='f' || Number(num[i])>=0 && Number(num[i])<=9)
            {
                ans=3
            }
            else{
                ans=2
                break
            }
        }
    }
    return ans
}  
//reset button function
document.getElementById("re").addEventListener("click",function()
    {
        document.getElementById("area").innerHTML=""
        document.getElementById("num").value=""
    })
//select option from firstnum
//main start code here and define a convert button listener
document.getElementById("sub").addEventListener("click",function()
    {
        const num=document.getElementById("num").value
        const tofrom=document.getElementById("tofrom")
        const optfirst=tofrom.value
        const tobase=document.getElementById("tobase")
        const optsecond=tobase.value
        if(optfirst=="Binary")
        {
            ans=binary(num)
            if(ans==1)
            {
                document.getElementById("area").innerHTML="please enter the value"
            }
            else if(ans==2)
            {
                document.getElementById("area").innerHTML="please enter the binary number"
            }
            else
            {
                if(optfirst=='Binary' && optsecond=="Octal")
                {
                    let oct=binaryTooctal(num)
                    if(Number(oct)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=oct
                    }
                }
                else if(optfirst=='Binary' && optsecond=='Decimal')
                {
                    let deci=binaryTodecimal(num)
                    if(Number(deci)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=deci
                    }
                }
                else if(optfirst=='Binary' && optsecond=="HexaDecimal")
                {
                    let hd=binaryTohexadecimal(num)
                    if(Number(hd)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=hd
                    }
                }
                else
                {
                    document.getElementById("area").innerHTML=num
                }
                
            }
        }
        else if(optfirst=="Octal")
        {
            ans=octal(num)
            if(ans==1)
            {
                document.getElementById("area").innerHTML="please enter the value"
            }
            else if(ans==2)
            {
                document.getElementById("area").innerHTML="please enter the octal number"
            }
            else{
                if(optfirst=="Octal" && optsecond=="Binary")
                {
                    const bi=octalTobinary(num)
                    if(Number(bi)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=bi
                    }
                }
                else if(optfirst=="Octal" && optsecond=="Decimal")
                {
                    const de=octalTodecimal(num)
                    if(de==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else
                    {
                        document.getElementById("area").innerHTML=de
                    }
                }
                else if(optfirst=="Octal" && optsecond=="HexaDecimal")
                {
                    const hd=octalTohexadecimal(num)
                    if(Number(hd)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=hd
                    }
                }
                else{
                    document.getElementById("area").innerHTML=num
                }
            }
        }
        else if(optfirst=="Decimal")
        {
            ans=decimal(num)
            if(ans==1)
            {
                document.getElementById("area").innerHTML="please enter the value"
            }
            else if(ans==2)
            {
                document.getElementById("area").innerHTML="please enter the decimal number"
            }
            else{
                if(optfirst=="Decimal" && optsecond=="Binary")
                {
                    const bi=decimalTobinary(num)
                    if(Number(bi)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=bi
                    }
                }
                else if(optfirst=="Decimal" && optsecond=="Octal")
                {
                    const oct=decimalTooctal(num)
                    if(Number(oct)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=oct
                    }
                }
                else if(optfirst=="Decimal" && optsecond=="HexaDecimal")
                {
                    const hd=decimalTohexadecimal(num)
                    if(Number(hd)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=hd
                    }
                }
                else{
                    document.getElementById("area").innerHTML=num
                }
            }
        }
        else
        {
            ans=hexadecimal(num)
            if(ans==1)
            {
                document.getElementById("area").innerHTML="please enter the value"
            }
            else if(ans==2)
            {
                document.getElementById("area").innerHTML="please enter the hexadecimal number"
            }
            else{
                if(optfirst=="HexaDecimal" && optsecond=="Binary")
                {
                    const bi=hexaTobinary(num)
                    if(Number(bi)==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=bi
                    }
                }
                else if(optfirst=="HexaDecimal" && optsecond=="Decimal")
                {
                    const de=hexaTodecimal(num)
                    if(de==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=de
                    }
                }
                else if(optfirst=="HexaDecimal" && optsecond=="Octal")
                {
                    const oct=hexaTooctal(num)
                    if(oct==0)
                    {
                        document.getElementById("area").innerHTML='0'
                    }
                    else{
                        document.getElementById("area").innerHTML=oct
                    }
                }
                else{
                    document.getElementById("area").innerHTML=num
                }
            }
        }
    }
)