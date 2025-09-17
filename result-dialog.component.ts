import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogModule } from "@angular/material/dialog";
import { CommonModule } from "@angular/common";

@Component({
    selector:'app-result-dialog',
    standalone:true,
    imports:[CommonModule, MatDialogModule],            
    template:`
    <h2 mat-dialog-title>Belépés sikeres</h2>
    <div mat-dialog-content>
        <p>{{data.message}}</p>
    </div>
    <div mat-dialog-actions align="end">
        <button mat-button mat-dialog-close>OK</button>
    </div>
    `

})
export class ResultDialogComponent{
    constructor(@Inject(MAT_DIALOG_DATA) public data:{message:string}){}
}