#!/usr/bin/env bash

./random.sh
ret="$?"
cnt=1
echo $ret
while [[ $ret == 0 ]]
do
    ./random.sh
    ret="$?"
    ((cnt++))
done 

echo "$cnt"
