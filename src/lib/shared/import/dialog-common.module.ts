import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import { CheckboxModule } from "primeng/checkbox";
import { DialogModule } from "primeng/dialog";
import { InputMaskModule } from "primeng/inputmask";
import { InputTextModule } from "primeng/inputtext";
import { MultiSelectModule } from "primeng/multiselect";
import { SelectModule } from "primeng/select";

export const DIALOG_COMMON_MODULE = [
  DialogModule,
  FormsModule,
  ReactiveFormsModule,
  InputTextModule,
  ButtonModule,
  CheckboxModule,
  MultiSelectModule,
  InputMaskModule,
  SelectModule
]
