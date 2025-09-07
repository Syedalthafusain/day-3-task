//print the numbers from 1 to 100 with the interval of 10
for(let i=1;i<=100;i=i+10)
{
    console.log(i);
}

//print the number from 10 to 1
for(let i=10;i>=1;i=i-1)
{
    console.log(i);
}

//print the multiple of 2 until 10
for(let i=1;i<=10;i=i+1)    
{
    console.log(i*2);
}

//print the number from 100 to 1 with the difference of 10
for(let i=100;i>=1;i=i-10)
{
    console.log(i)
}

//write a function to print the eligble, Not eligble voters separately from the list
of array [18,17,16,15,10,8,7,9,35,40,86,75,0]. Note: print invalid if the voter age is 0.

var age=[18,17,16,15,10,8,7,9,35,40,86,75,0]
for(let i=0;i<age.length;i=i+1)
    {
        if(age[i]>=18)
            {
        console.log(age[i]+"is eligible");
            }
            else if(age[i]===0)
            {
               console.log(age[i]+"is invalid");
            }
            else
                {
                console.log(age[i]+"is not eligible");
                }
            }
