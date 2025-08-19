import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';
import { TaskUpdateService } from '../../services/task-update.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {
  tasks: Task[] = [];
  errorMessage = '';
  private updateSubscription?: Subscription;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private taskUpdateService: TaskUpdateService
  ) {}

  ngOnInit() {
    this.loadTasks();

    // Όταν ενημερωθεί κάποιο task (π.χ. ολοκληρώθηκε), ξαναφορτώνουμε τα tasks
    this.updateSubscription = this.taskUpdateService.taskUpdated$.subscribe(() => {
      this.loadTasks();
    });
  }

  ngOnDestroy() {
    this.updateSubscription?.unsubscribe();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
      },
      error: (err) => {
        this.errorMessage = 'Σφάλμα κατά τη φόρτωση των εργασιών';
        console.error(err);
      }
    });
  }

  goToEdit(taskId?: number) {
    if (typeof taskId === 'number') {
      this.router.navigate(['/tasks/edit', taskId]);
    }
  }

  goToCreate() {
    this.router.navigate(['/tasks/new']);
  }

  deleteTask(taskId: number) {
    if (confirm('Είστε σίγουροι ότι θέλετε να διαγράψετε αυτήν την εργασία;')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (err) => {
          this.errorMessage = 'Σφάλμα κατά τη διαγραφή της εργασίας';
          console.error(err);
        }
      });
    }
  }
}
