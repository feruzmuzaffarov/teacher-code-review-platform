export interface Review {
  id: string;
  studentId: string;
  comment: string;
  rating: number;
  createdAt: Date;
  lineNumber?: number;
  fileName?: string;
}

export class ReviewManager {
  private reviews: Map<string, Review[]> = new Map();
  private reviewCounter: number = 0;

  addReview(studentId: string, comment: string, fileName?: string, lineNumber?: number, rating: number = 0): Review {
    const review: Review = {
      id: `review_${++this.reviewCounter}`,
      studentId,
      comment,
      rating,
      createdAt: new Date(),
      lineNumber,
      fileName
    };

    if (!this.reviews.has(studentId)) {
      this.reviews.set(studentId, []);
    }

    this.reviews.get(studentId)!.push(review);
    return review;
  }

  getStudentReviews(studentId: string): Review[] {
    return this.reviews.get(studentId) || [];
  }

  getAllReviews(): Review[] {
    const allReviews: Review[] = [];
    this.reviews.forEach(reviews => {
      allReviews.push(...reviews);
    });
    return allReviews;
  }

  deleteReview(reviewId: string): boolean {
    for (const [, reviews] of this.reviews) {
      const index = reviews.findIndex(r => r.id === reviewId);
      if (index !== -1) {
        reviews.splice(index, 1);
        return true;
      }
    }
    return false;
  }

  getStatistics() {
    const stats = {
      totalReviews: 0,
      averageRating: 0,
      studentsReviewed: 0
    };

    this.reviews.forEach(reviews => {
      stats.totalReviews += reviews.length;
      stats.studentsReviewed++;
      reviews.forEach(review => {
        stats.averageRating += review.rating;
      });
    });

    if (stats.totalReviews > 0) {
      stats.averageRating /= stats.totalReviews;
    }

    return stats;
  }
}
