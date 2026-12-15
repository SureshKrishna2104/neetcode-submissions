class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const st =new Set();
        for(let i=0;i<nums.length;i++){
            const hashset=new Set();
            for(let j=i+1;j<nums.length;j++){
                const third=-(nums[i]+nums[j])
                if(hashset.has(third)){
                  const temp=[nums[i],nums[j],third];
                  temp.sort((a,b)=>a-b);
                  st.add(temp.join(','));
                }
                hashset.add(nums[j]);
            }
        }
        const ans = [...st].map(item => item.split(',').map(Number));
    return ans;
    }
}
