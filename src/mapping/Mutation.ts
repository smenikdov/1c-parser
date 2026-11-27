type AnyObject = Record<string, any>;
type MutationFunction = (obj: AnyObject) => AnyObject;

export class Mutation {
    private readonly mutationFunction: MutationFunction;

    private constructor(mutationFunction: MutationFunction) {
        this.mutationFunction = mutationFunction;
    }

    public apply(object: AnyObject) {
        return this.mutationFunction(object);
    }

    static array(key: string, value: unknown) {
        return new Mutation((obj) => {
            obj[key] = obj[key] || [];
            obj[key].push(value);
            return obj;
        });
    }

    static scalar(key: string, value: unknown) {
        return new Mutation((obj) => {
            obj[key] = value
            return obj;
        });
    }
}


