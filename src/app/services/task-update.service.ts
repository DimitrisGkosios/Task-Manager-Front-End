import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskUpdateService {
  private taskUpdatedSource = new Subject<void>();

  // Observable που μπορούν να εγγραφούν άλλα components
  taskUpdated$ = this.taskUpdatedSource.asObservable();

  // Ειδοποιεί ότι έγινε ενημέρωση ή αλλαγή στα tasks
  notifyTaskUpdated() {
    this.taskUpdatedSource.next();
  }
}
