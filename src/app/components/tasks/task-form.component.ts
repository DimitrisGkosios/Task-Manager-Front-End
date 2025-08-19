import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskUpdateService } from '../../services/task-update.service';

@Component({
  standalone: true,
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  task = {
    title: '',
    description: '',
    completed: false
  };

  isEditMode = false;
  taskId: number | null = null;
  message = '';

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router,
    private taskUpdateService: TaskUpdateService  // ✅ Εισαγωγή του service
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.taskId = +idParam;
      this.taskService.getTask(this.taskId).subscribe({
        next: (data) => this.task = data,
        error: () => this.message = 'Σφάλμα φόρτωσης εργασίας'
      });
    }
  }

  saveTask() {
    if (this.isEditMode && this.taskId !== null) {
      this.taskService.updateTask(this.taskId, this.task).subscribe({
        next: () => {
          this.taskUpdateService.notifyTaskUpdated(); // ✅ Ειδοποίηση αλλαγής
          this.router.navigate(['/tasks']);
        },
        error: () => this.message = 'Σφάλμα κατά την ενημέρωση'
      });
    } else {
      this.taskService.createTask(this.task).subscribe({
        next: () => {
          this.taskUpdateService.notifyTaskUpdated(); // ✅ Ειδοποίηση αλλαγής
          this.router.navigate(['/tasks']);
        },
        error: () => this.message = 'Σφάλμα κατά τη δημιουργία'
      });
    }
  }
}
