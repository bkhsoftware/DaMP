// __mocks__/workerMock.js
class Worker {
  constructor() {
    this.onmessage = null;
  }

  postMessage(msg) {
    if (msg.type === 'GENERATE_MEAL_PLAN') {
      setTimeout(() => {
        if (this.onmessage) {
          this.onmessage({
            data: {
              type: 'SUCCESS',
              payload: {
                meals: {
                  breakfast: {
                    foods: [{ name: 'Oatmeal', servingSize: '1 cup' }],
                    nutritionTotals: {
                      calories: 307,
                      protein: 10,
                      carbs: 55,
                      fat: 5
                    }
                  },
                  lunch: {
                    foods: [{ name: 'Sandwich', servingSize: '1 serving' }],
                    nutritionTotals: {
                      calories: 350,
                      protein: 15,
                      carbs: 45,
                      fat: 12
                    }
                  },
                  dinner: {
                    foods: [{ name: 'Chicken', servingSize: '1 serving' }],
                    nutritionTotals: {
                      calories: 400,
                      protein: 30,
                      carbs: 25,
                      fat: 18
                    }
                  },
                  snacks: {
                    foods: [{ name: 'Apple', servingSize: '1 medium' }],
                    nutritionTotals: {
                      calories: 95,
                      protein: 0.5,
                      carbs: 25,
                      fat: 0.3
                    }
                  }
                }
              }
            }
          });
        }
      }, 100);
    }
  }

  terminate() {}
}

export default Worker;
global.Worker = Worker;
