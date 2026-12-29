// Each replica occupies one compatible device. Allocate restricted jobs first.
extern "C" int placed(int high, int other, int restricted, int flexible) {
    int fixed = restricted < high ? restricted : high;
    int free = high + other - fixed;
    return fixed + (flexible < free ? flexible : free);
}
#ifdef TEST
#include <cassert>
int main(){
    for(int h=0;h<=32;h++) for(int l=0;l<=32;l++)
    for(int a=0;a<=32;a++) for(int b=0;b<=32;b++){
        int best=0;
        for(int i=0;i<=a && i<=h;i++){
            int n=i+(b<h+l-i?b:h+l-i);
            if(n>best) best=n;
        }
        assert(placed(h,l,a,b)==best);
    }
}
#endif
