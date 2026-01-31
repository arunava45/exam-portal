import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../../services/exam/exam.service';
import { ExamResult } from '../../../models/models';

@Component({
    selector: 'app-my-results',
    templateUrl: './my-results.component.html',
    styleUrls: ['./my-results.component.scss']
})
export class MyResultsComponent implements OnInit {
    results: ExamResult[] = [];
    loading = true;

    constructor(private examService: ExamService) { }

    ngOnInit(): void {
        this.loadResults();
    }

    loadResults(): void {
        this.examService.getMyResults().subscribe(
            results => {
                this.results = results;
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }
}
