import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
let cl=console.log
@Component({
  selector: 'app-passenger',
  templateUrl: './passenger.component.html',
  styleUrls: ['./passenger.component.scss']
})
export class PassengerComponent implements OnInit {
isdisabled:boolean=true
@ViewChild('micro')micro!:ElementRef
@ViewChild("tsc")tsc!:ElementRef
@ViewChild('tcs')tcs!:ElementRef
@ViewChild('sbi')sbi!:ElementRef
@ViewChild('kotak')kotak!:ElementRef
@ViewChild('maharastra')maharastra!:ElementRef
@ViewChild('Delhi')Delhi!:ElementRef
@ViewChild('punjab')punjab!:ElementRef
@ViewChild('goa')goa!:ElementRef
@ViewChild('vivo')vivo!:ElementRef
@ViewChild('iphone')iphone!:ElementRef
@ViewChild('dell')dell!:ElementRef
@ViewChild('hp')hp!:ElementRef
@ViewChild('axis')axis!:ElementRef
@ViewChild('icic')icic!:ElementRef
  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.isdisabled=false
    }, 2000);
  }


  onkeyupvalue(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    console.log(val)
 

  }

  onkeyupval(eve:Event){
   let val=(eve.target as HTMLInputElement).value
   console.log(val)
  }


  onkeypassword(eve:Event){
    let val=(eve.target as HTMLInputElement ).value
    console.log(val)
    // document.write(val)
  }

  onconformpassword(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    console.log(val)
  }

  onuser1(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    console.log(val)
  }


  onproduct(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    console.log(val)
  }

  passenger(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    console.log(val)
  }


  onkeypassenger1(eve:Event){
    let val=(eve.target as HTMLInputElement).value
    cl(val)
  }

    onproduct1(eve:Event){
      let val=(eve.target as HTMLInputElement).value;
      cl(val)
    }

    onpune(eve:Event){
      let val=(eve.target as HTMLInputElement).value
      cl(val)
    }

    onshivn(eve:Event){
      let val=(eve.target as HTMLInputElement).value
      cl(val)
    }
    pathade(eve:Event){
      let val=(eve.target as HTMLInputElement).value
      cl(val)
    }

    pathade1(eve:Event){
      let val=(eve.target as HTMLInputElement).value
      cl(val)
    }

    Google(e:Event){
      let val=(e.target as HTMLInputElement).value
      cl(val)
    }

    react(eve:Event){
      let val=(eve.target as HTMLInputElement).value
      cl(val)
    }
// two waydata binding

    onusername(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }

    onpassword(eve:HTMLInputElement){
      let val=eve.value;
      cl(val)
      eve.value=''
    }
    onconformpassword2(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }

    onemailadd(eve:HTMLInputElement){
      let val=eve.value;
      cl(val)
      eve.value=''
    }

    onemail2(eve:HTMLInputElement){
      let val=eve.value
      console.log(val)
      eve.value=''
    }

    onage2(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }

    onnative(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }


    onGoogle1(Google1:HTMLInputElement){
      let val=Google1.value
      cl(val)
   
   Google1.value=''
    }


    onmicrosoft(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }


    onjio(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }

    onBsnal(eve:HTMLInputElement){
      let val=eve.value;
      cl(val)
      eve.value=''
    }

    onAirtel(eve:HTMLInputElement){
      let val=eve.value
      cl(val)
      eve.value=''
    }

    onvi(e:HTMLInputElement){
      let val=e.value
      cl(val)
      e.value=''
    }

    onVodafone(ele:HTMLInputElement){
      let val=ele.value
      cl(val)
      ele.value=''
    }

    onidea(p:HTMLInputElement){
      let val=p.value;
      cl(p)
      p.value=''
    }

    // two way data binding with @viewchild
    onaddmicro(){
     let val=this.micro.nativeElement.value
     cl(val)
     this.micro.nativeElement.value=''
    }

    ontsc(){
     let val=this.tsc.nativeElement.value
     cl(val)
     this.tsc.nativeElement.value=''
    }

    ontsc1(){
      let val=this.tcs.nativeElement.value
      cl(val)
      this.tcs.nativeElement.value=''
    }

    onsbi(){
let val=this.sbi.nativeElement.value
this.sbi.nativeElement.value=''
    }

    onkotak(){
let val=this.kotak.nativeElement.value
cl(val)
this.kotak.nativeElement.value=''
    }


    onmaharastra(){
let val=this.maharastra.nativeElement.value
cl(val)
this.maharastra.nativeElement.value=''
    }

    onDelhi(){
  let val=this.Delhi.nativeElement.value
cl(val)
this.Delhi.nativeElement.value=''
    }

    onPunjab(){
      let val=this.punjab.nativeElement.value
      cl(val)
      this.punjab.nativeElement.value=''
    }

    ongoa(){
      let val=this.goa.nativeElement.value;
      cl(val)
      this.goa.nativeElement.value=''
    }

    vivoadd(){
      let val=this.vivo.nativeElement.value
      cl(val)
      this.vivo.nativeElement.value=''
    }

    oniphone(){
      let val=this.iphone.nativeElement.value
      cl(val)
      this.iphone.nativeElement.value=''
    }

    ondell(){
      let val=this.dell.nativeElement.value
      cl(val)
      this.dell.nativeElement.value=''
    }
    onhp(){
      let val=this.hp.nativeElement.value
      cl(val)
      this.hp.nativeElement.value=''
    }

    onicic(){
      let val=this.icic.nativeElement.value;
      cl(val)
      this.icic.nativeElement.value=''
    }
    onaxis(){
      let val=this.axis.nativeElement.value;
      cl(val)
      this.axis.nativeElement.value=''
    }
}
